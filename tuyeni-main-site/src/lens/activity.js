// Turns raw pose landmarks and object detections into a plain account of what a person is doing:
// present or away, moving or still, hand raised, hand at the ear, and for how long.
// Pure logic, no DOM: update() takes one frame and returns a snapshot.

const NOSE = 0, L_EAR = 7, R_EAR = 8, L_SH = 11, R_SH = 12, L_WR = 15, R_WR = 16, L_HIP = 23, R_HIP = 24;
const TORSO = [L_SH, R_SH]; // shoulders only: hips drop in and out of view at a desk or counter

const HOLD_MS = 500; // a new state must hold this long before it replaces the current one
const AWAY_MS = 1500; // no person for this long counts as having left
const IDLE_MS = 8000; // still for this long counts as idle
const CALL_MS = 1200; // hand at the ear for this long counts as a call
// Movement is measured over about a second, not frame to frame, so landmark jitter does not count as moving.
const WINDOW_MS = 1000;
const BODY_ON = 0.3; const BODY_OFF = 0.16; // torso travel, in shoulder-widths
const HAND_ON = 0.9; const HAND_OFF = 0.5; // wrist travel relative to the torso
const SCALE_ON = 0.18; const SCALE_OFF = 0.1; // walking towards or away from the camera
export const NAMES = { tv: 'tv monitor', 'dining table': 'desk', 'cell phone': 'cellphone', 'potted plant': 'plant', remote: 'remote control', bottle: 'bottle or can' };

export const STATES = {
  away: 'Nobody in view',
  moving: 'Moving',
  still: 'Standing still',
  idle: 'Idle',
  raised: 'Hand raised',
  call: 'Hand at ear',
};

export const TASKS = [
  ['raise', 'Raise a hand'],
  ['call', 'Hold your phone to your ear'],
  ['idle', 'Stand still for 8 seconds'],
  ['object', 'Hold up your cellphone'],
  ['leave', 'Step out of view and come back'],
  ['zone', 'Draw a zone and step into it'],
];

const vis = (p) => p && (p.visibility ?? 1) > 0.5;

export function fmtDur(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  return `${m} min ${String(s % 60).padStart(2, '0')} s`;
}

function pickPrimary(poses, aspect) {
  let best = null; let bestW = 0;
  for (const lm of poses) {
    const a = lm[L_SH]; const b = lm[R_SH];
    if (!vis(a) || !vis(b)) continue;
    const w = Math.hypot((a.x - b.x) * aspect, a.y - b.y);
    if (w > bestW) { bestW = w; best = lm; }
  }
  return best ? { lm: best, sw: Math.max(bestW, 0.02) } : null;
}

export function createTracker(clock = () => new Date()) {
  let state = 'away'; let since = 0; let started = false;
  let cand = 'away'; let candSince = 0;
  let lastSeen = -Infinity; let enteredAt = 0; let stillSince = 0; let earSince = 0; let idleFrom = 0;
  let hist = []; let sm = null; let lastT = 0;
  let leftOnce = false;
  const stats = { present: 0, moving: 0, idle: 0, call: 0 };
  const objects = new Map();
  const done = {};
  let events = [];
  let head = null;

  const log = (text, detail) => { events = [{ at: clock(), text, detail: detail || '' }, ...events].slice(0, 300); };
  const tick = (k) => { if (!done[k]) done[k] = true; };

  function enter(next, now) {
    const held = now - since;
    if (state === 'idle') log('Idle ended', `still for ${fmtDur((next === 'away' ? lastSeen : now) - idleFrom)}`);
    if (state === 'call') log('Hand left the ear', `held for ${fmtDur(held)}`);
    if (state === 'away' && next !== 'away') {
      enteredAt = now; log(started ? 'Person back in view' : 'Person in view');
      if (leftOnce) tick('leave');
      started = true;
    }
    if (next === 'away') { log('Left the view', `present for ${fmtDur(lastSeen - enteredAt)}`); leftOnce = true; }
    if (next === 'idle') { log('Idle', `no movement for ${fmtDur(now - stillSince)}`); tick('idle'); idleFrom = stillSince; }
    if (next === 'raised') { log('Hand raised'); tick('raise'); }
    if (next === 'call') { log('Hand at ear', 'likely a phone call'); tick('call'); }
    if (next === 'moving' && state !== 'away') log('Moving');
    state = next; since = now;
  }

  function update(poses, dets, now, aspect = 16 / 9) {
    const dt = lastT ? Math.min(250, now - lastT) : 0; lastT = now;
    const who = pickPrimary(poses || [], aspect);

    for (const d of dets || []) {
      const c = d.categories?.[0];
      if (!c || c.categoryName === 'person' || c.score < 0.3) continue;
      const name = NAMES[c.categoryName] || c.categoryName;
      const o = objects.get(name) || { name, frames: 0, last: 0 };
      o.frames += 1; o.last = now; objects.set(name, o);
      if (o.frames === 6) { log(`Object seen: ${name}`); tick('object'); }
    }

    let want = state;
    if (who) {
      const { lm, sw } = who;
      lastSeen = now;
      // smooth the torso centre, the shoulder width and the wrists, then compare with about a second ago
      const tp = TORSO.filter((i) => vis(lm[i]));
      const cx = tp.reduce((q, i) => q + lm[i].x, 0) / (tp.length || 1);
      const cy = tp.reduce((q, i) => q + lm[i].y, 0) / (tp.length || 1);
      const cur = { cx, cy, sw, wl: vis(lm[L_WR]) ? [lm[L_WR].x - cx, lm[L_WR].y - cy] : null, wr: vis(lm[R_WR]) ? [lm[R_WR].x - cx, lm[R_WR].y - cy] : null };
      const mix = (o, n, k = 0.35) => (o == null ? n : o + (n - o) * k);
      const mixP = (o, n) => (n ? (o ? [mix(o[0], n[0]), mix(o[1], n[1])] : n) : null);
      sm = sm ? { cx: mix(sm.cx, cur.cx), cy: mix(sm.cy, cur.cy), sw: mix(sm.sw, cur.sw, 0.2), wl: mixP(sm.wl, cur.wl), wr: mixP(sm.wr, cur.wr) } : cur;
      hist.push({ t: now, ...sm });
      while (hist.length > 2 && now - hist[0].t > WINDOW_MS) hist.shift();
      // how far each point ranged over the window (the diagonal of the area it covered)
      let body = 0; let hand = 0; let grow = 0;
      if (now - hist[0].t >= WINDOW_MS * 0.6) {
        const range = (get) => {
          let x0 = Infinity; let x1 = -Infinity; let y0 = Infinity; let y1 = -Infinity; let n = 0;
          for (const h of hist) { const p = get(h); if (!p) continue; n += 1; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
          return n > 2 ? Math.hypot((x1 - x0) * aspect, y1 - y0) / sm.sw : 0;
        };
        body = range((h) => [h.cx, h.cy]);
        hand = Math.max(range((h) => h.wl), range((h) => h.wr));
        const ws = hist.map((h) => h.sw);
        grow = Math.max(...ws) / Math.min(...ws) - 1;
      }

      const nose = lm[NOSE];
      const top = vis(nose) ? nose.y - 0.45 * sw : Math.min(lm[L_SH].y, lm[R_SH].y) - 0.9 * sw;
      const raised = [L_WR, R_WR].some((i) => vis(lm[i]) && lm[i].y < top);
      const near = (w, e) => vis(lm[w]) && lm[e] && Math.hypot((lm[w].x - lm[e].x) * aspect, lm[w].y - lm[e].y) < 0.6 * sw;
      const atEar = !raised && (near(L_WR, L_EAR) || near(R_WR, R_EAR) || near(L_WR, R_EAR) || near(R_WR, L_EAR));
      if (atEar) { if (!earSince) earSince = now; } else earSince = 0;

      const movingNow = state === 'moving'
        ? body > BODY_OFF || hand > HAND_OFF || grow > SCALE_OFF
        : body > BODY_ON || hand > HAND_ON || grow > SCALE_ON;
      if (movingNow) stillSince = 0; else if (!stillSince) stillSince = now;

      if (raised) want = 'raised';
      else if (earSince && now - earSince >= CALL_MS) want = 'call';
      else if (movingNow) want = 'moving';
      else if (stillSince && now - stillSince >= IDLE_MS) want = 'idle';
      else want = 'still';

      head = { x: vis(nose) ? nose.x : (lm[L_SH].x + lm[R_SH].x) / 2, y: top - 0.25 * sw };

      stats.present += dt;
      if (state === 'moving') stats.moving += dt;
      if (state === 'idle') stats.idle += dt;
      if (state === 'call') stats.call += dt;
    } else {
      hist = []; sm = null; earSince = 0; stillSince = 0;
      if (now - lastSeen >= AWAY_MS) { want = 'away'; head = null; }
    }

    if (want !== state) {
      if (want !== cand) { cand = want; candSince = now; }
      const need = want === 'away' || want === 'idle' || want === 'call' ? 0 : HOLD_MS;
      if (now - candSince >= need) enter(want, now);
    } else cand = state;

    return {
      state,
      label: STATES[state],
      held: state === 'idle' ? now - idleFrom : now - since,
      people: (poses || []).length,
      head,
      stats,
      events,
      done,
      objects: [...objects.values()].filter((o) => o.frames >= 6).sort((a, b) => b.last - a.last).map((o) => o.name),
    };
  }

  return { update, note: log };
}
