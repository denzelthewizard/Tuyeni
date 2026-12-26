// Zones, alerts and the session timeline. Sits on top of the activity tracker.
// Pure logic, no DOM: update() takes one frame and returns a snapshot.
import { fmtDur } from './activity.js';

const IN_MS = 600; // inside this long before it counts as a visit
const OUT_MS = 1500; // outside this long before it counts as having left
const PHONE_MS = 3000; // a phone must be in view, or at the ear, this long
const PHONE_GAP = 1500; // the detector may lose the phone for this long

export const RULES = [
  ['idle', 'Someone stands idle', [10, 30, 60], 'for'],
  ['empty', 'The zone is left empty', [10, 30, 60], 'for'],
  ['enter', 'Someone enters the zone', null, ''],
  ['phone', 'A cellphone is in use', null, ''],
];
export const DEFAULT_RULES = { idle: { on: true, sec: 10 }, empty: { on: true, sec: 10 }, enter: { on: false }, phone: { on: true } };

export const inside = (z, p) => p.x >= z.x && p.x <= z.x + z.w && p.y >= z.y && p.y <= z.y + z.h;

export function createWatch(note = () => {}, clock = () => new Date()) {
  let zone = null; let zoneT = 0;
  let occupied = false; let since = 0; let flip = 0; let visits = 0; let occTotal = 0;
  let phoneSince = 0; let phoneLast = -Infinity; let phoneTotal = 0;
  let last = 0; let first = 0; let started = null; let nextId = 1;
  const fired = {};
  let alerts = [];
  const line = []; // [{ state, from, to }]
  let zoneDone = false;

  function setZone(z) {
    zone = z; zoneT = 0; occupied = false; since = 0; flip = 0; visits = 0; occTotal = 0; fired.empty = false; fired.enter = false;
  }

  // points: one { x, y } per person, in the same 0..1 space as the zone
  function update({ state, held, points, phone, rules, zoneName = 'Zone', now }) {
    const dt = last ? Math.min(250, now - last) : 0;
    if (!last) { first = now; started = clock(); }
    // A gap (camera stopped, tab hidden) must not be counted as time worked or time empty.
    const gap = last ? now - last - dt : 0;
    if (gap > 1000) { if (since) since += gap; if (flip) flip += gap; if (phoneSince) phoneSince += gap; phoneLast += gap; }
    last = now;
    const fresh = [];
    const fire = (key, title, detail) => {
      const a = { id: nextId++, key, at: clock(), t: now, title, detail, shot: null };
      alerts = [a, ...alerts].slice(0, 30); fresh.push(a); note(`Alert: ${title}`, detail);
    };

    const seg = line[line.length - 1];
    if (seg && seg.state === state && gap <= 1000) seg.to = now; else line.push({ state, from: now - (gap > 1000 ? 0 : dt), to: now });
    if (line.length > 600) line.splice(0, line.length - 600);

    if (zone) {
      if (!zoneT) { zoneT = now; since = now; }
      const here = points.some((p) => inside(zone, p));
      if (here !== occupied) {
        if (!flip) flip = now;
        if (now - flip >= (here ? IN_MS : OUT_MS)) {
          const spent = flip - since;
          occupied = here; since = flip; flip = 0;
          if (here) {
            visits += 1; zoneDone = true; fired.empty = false;
            note(`${zoneName}: someone came in`, visits > 1 ? `empty for ${fmtDur(spent)}` : '');
            if (rules.enter?.on) fire('enter', `Someone entered ${zoneName}`, visits > 1 ? `It had been empty for ${fmtDur(spent)}` : 'First visit');
          } else note(`${zoneName}: left empty`, `occupied for ${fmtDur(spent)}`);
        }
      } else flip = 0;
      if (occupied) occTotal += dt;
      const emptyFor = occupied ? 0 : now - since;
      if (rules.empty?.on && !occupied && !fired.empty && emptyFor >= rules.empty.sec * 1000) {
        fired.empty = true; fire('empty', `${zoneName} is empty`, `Nobody there for ${fmtDur(emptyFor)}`);
      }
    }

    if (state === 'idle') {
      if (rules.idle?.on && !fired.idle && held >= rules.idle.sec * 1000) { fired.idle = true; fire('idle', 'Someone is idle', `No movement for ${fmtDur(held)}`); }
    } else fired.idle = false;

    if (phone || state === 'call') { phoneLast = now; if (!phoneSince) phoneSince = now; }
    if (phoneSince && now - phoneLast > PHONE_GAP) { phoneSince = 0; fired.phone = false; }
    if (phoneSince) {
      phoneTotal += dt;
      if (rules.phone?.on && !fired.phone && phoneLast - phoneSince >= PHONE_MS) { fired.phone = true; fire('phone', 'Cellphone in use', `In use for ${fmtDur(now - phoneSince)}`); }
    }

    return {
      zone: zone ? { occupied, held: now - since, visits, share: now > zoneT ? occTotal / Math.max(1, now - zoneT) : 0, total: occTotal, hot: !!rules.empty?.on && !occupied && now - since >= rules.empty.sec * 1000 } : null,
      alerts, fresh, line, first, now, started, phoneTotal, zoneDone,
    };
  }
  return { update, setZone };
}
