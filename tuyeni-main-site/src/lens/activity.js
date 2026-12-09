// Turns raw pose landmarks and object detections into a plain account of what a person is doing:
// present or away, moving or still, hand raised, hand at the ear, and for how long.
// Pure logic, no DOM: update() takes one frame and returns a snapshot.

const NOSE = 0, L_EAR = 7, R_EAR = 8, L_SH = 11, R_SH = 12, L_WR = 15, R_WR = 16, L_HIP = 23, R_HIP = 24;
const TRACK = [NOSE, L_SH, R_SH, L_WR, R_WR, L_HIP, R_HIP];

const HOLD_MS = 500; // a new state must hold this long before it replaces the current one
const AWAY_MS = 1500; // no person for this long counts as having left
const IDLE_MS = 8000; // still for this long counts as idle
const CALL_MS = 1200; // hand at the ear for this long counts as a call
const MOVE_ON = 0.42; // shoulder-widths per second
const MOVE_OFF = 0.16;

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
  ['object', 'Hold up an everyday object'],
  ['leave', 'Step out of view and come back'],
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
  let lastSeen = -Infinity; let enteredAt = 0; let stillSince = 0; let earSince = 0;
  let prev = null; let prevT = 0; let speed = 0; let lastT = 0;
  let leftOnce = false;
  const stats = { present: 0, moving: 0, idle: 0, call: 0 };
  const objects = new Map();
  const done = {};
  let events = [];
  let head = null;

  const log = (text, detail) => { events = [{ at: clock(), text, detail: detail || '' }, ...events].slice(0, 40); };
  const tick = (k) => { if (!done[k]) done[k] = true; };

  function enter(next, now) {
    const held = now - since;
    if (state === 'idle') log('Idle ended', `still for ${fmtDur(now - stillSince)}`);
    if (state === 'call') log('Hand left the ear', `held for ${fmtDur(held)}`);
    if (state === 'away' && next !== 'away') {
      enteredAt = now; log(started ? 'Person back in view' : 'Person in view');
      if (leftOnce) tick('leave');
      started = true;
    }
    if (next === 'away') { log('Left the view', `present for ${fmtDur(lastSeen - enteredAt)}`); leftOnce = true; }
    if (next === 'idle') { log('Idle', `no movement for ${fmtDur(now - stillSince)}`); tick('idle'); }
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
      if (!c || c.categoryName === 'person' || c.score < 0.5) continue;
      const o = objects.get(c.categoryName) || { name: c.categoryName, frames: 0, last: 0 };
      o.frames += 1; o.last = now; objects.set(c.categoryName, o);
      if (o.frames === 6) { log(`Object seen: ${c.categoryName}`); tick('object'); }
    }

    let want = state;
    if (who) {
      const { lm, sw } = who;
      lastSeen = now;
      // movement, in shoulder-widths per second
      if (prev && now > prevT) {
        let sum = 0; let n = 0;
        for (const i of TRACK) {
          const a = lm[i]; const b = prev[i];
          if (!vis(a) || !b) continue;
          sum += Math.hypot((a.x - b.x) * aspect, a.y - b.y); n += 1;
        }
        if (n) {
          const v = (sum / n / sw) / ((now - prevT) / 1000);
          speed = speed ? speed * 0.8 + v * 0.2 : v;
        }
      }
      prev = TRACK.reduce((o, i) => { if (vis(lm[i])) o[i] = { x: lm[i].x, y: lm[i].y }; return o; }, {});
      prevT = now;

      const nose = lm[NOSE];
      const top = vis(nose) ? nose.y - 0.45 * sw : Math.min(lm[L_SH].y, lm[R_SH].y) - 0.9 * sw;
      const raised = [L_WR, R_WR].some((i) => vis(lm[i]) && lm[i].y < top);
      const near = (w, e) => vis(lm[w]) && lm[e] && Math.hypot((lm[w].x - lm[e].x) * aspect, lm[w].y - lm[e].y) < 0.6 * sw;
      const atEar = !raised && (near(L_WR, L_EAR) || near(R_WR, R_EAR) || near(L_WR, R_EAR) || near(R_WR, L_EAR));
      if (atEar) { if (!earSince) earSince = now; } else earSince = 0;

      const movingNow = state === 'moving' ? speed > MOVE_OFF : speed > MOVE_ON;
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
      prev = null; speed = 0; earSince = 0; stillSince = 0;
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
      held: state === 'idle' ? now - stillSince : now - since,
      people: (poses || []).length,
      head,
      stats,
      events,
      done,
      objects: [...objects.values()].filter((o) => o.frames >= 6).sort((a, b) => b.last - a.last).map((o) => o.name),
    };
  }

  return { update };
}
