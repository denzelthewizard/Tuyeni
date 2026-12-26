// A small queue simulation of a filling station: cars arrive, wait, are served by attendants, and leave.
// Used by the scene on the Lens page. Invented numbers, no real station. Pure logic, seeded, time in seconds.

export const BAYS = [{ y: 3, isl: 6 }, { y: 9, isl: 6 }, { y: 13, isl: 16 }, { y: 19, isl: 16 }];
export const STOP_X = 15;
export const LIMIT = 120; // seconds a car may wait before Lens raises it
const IN_X = -8; const OUT_X = 40;
const REST = [{ x: 21.5, y: 1 }, { x: 21.5, y: 5.6 }, { x: 21.5, y: 11 }, { x: 21.5, y: 15.6 }];
const LANE_X = 19.2; // attendants cross in front of the parked cars
const CAR_V = 2.2; const WALK_V = 1.3;

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export function createForecourt({ staff = 2, perHour = 30, seed = 7 } = {}) {
  const r = rng(seed);
  const s = { t: 0, cars: [], crew: [], alerts: [], served: 0, waits: 0, waited: 0, late: 0, passed: 0, busy: 0, crewTime: 0, arrived: 0 };
  let rate = perHour; let carId = 1; let nextCar = 5; let crewId = 1;

  const addCrew = () => { const i = s.crew.length; s.crew.push({ id: crewId++, x: REST[i].x, y: REST[i].y, rest: REST[i], path: [], state: 'idle', still: 0, car: null, slow: 0 }); };
  const setStaff = (n) => {
    while (s.crew.length < n) addCrew();
    while (s.crew.length > n) {
      const c = s.crew.pop();
      if (c.car && c.car.phase !== 'leaving') { c.car.by = null; if (c.car.phase === 'serving') c.car.phase = 'waiting'; }
    }
  };
  const setRate = (n) => { rate = n; nextCar = Math.min(nextCar, s.t + 7200 / n); };
  setStaff(staff);

  const go = (c, x, y) => { c.path = [{ x: LANE_X, y: c.y }, { x: LANE_X, y }, { x, y }]; };

  function step(dt) {
    s.t += dt;
    if (s.t >= nextCar) {
      nextCar = s.t + Math.min(900, (-Math.log(1 - r()) * 3600) / rate);
      s.arrived += 1;
      const free = BAYS.map((_, i) => i).filter((i) => !s.cars.some((c) => c.bay === i && c.x < STOP_X + 12));
      if (!free.length) s.passed += 1;
      else s.cars.push({ id: carId++, bay: free[Math.floor(r() * free.length)], x: IN_X, phase: 'arriving', wait: 0, serve: 0, need: 130 + r() * 140, by: null, late: false, kind: Math.floor(r() * 3) });
    }
    for (const c of s.cars) {
      if (c.phase === 'arriving') { c.x = Math.min(STOP_X, c.x + CAR_V * dt); if (c.x >= STOP_X) c.phase = 'waiting'; }
      else if (c.phase === 'waiting') {
        c.wait += dt;
        if (!c.late && c.wait >= LIMIT) {
          c.late = true; s.late += 1;
          const idle = s.crew.filter((a) => a.state === 'idle').length;
          s.alerts.unshift({ id: c.id, t: s.t, bay: c.bay + 1, idle, title: `Pump ${c.bay + 1}: car waiting 2 minutes`, detail: idle ? `${idle} attendant${idle > 1 ? 's' : ''} standing idle` : 'Everyone is busy with another car' });
          s.alerts.length = Math.min(s.alerts.length, 20);
        }
      } else if (c.phase === 'serving') { c.serve += dt; if (c.serve >= c.need) { c.phase = 'leaving'; s.served += 1; } }
      else c.x += CAR_V * dt;
    }
    s.cars = s.cars.filter((c) => c.x < OUT_X);

    for (const a of s.crew) {
      s.crewTime += dt; if (a.state !== 'idle') s.busy += dt;
      if (a.path.length) {
        let left = WALK_V * dt;
        while (left > 0 && a.path.length) {
          const p = a.path[0]; const d = Math.hypot(p.x - a.x, p.y - a.y);
          if (d <= left) { a.x = p.x; a.y = p.y; left -= d; a.path.shift(); } else { a.x += ((p.x - a.x) / d) * left; a.y += ((p.y - a.y) / d) * left; left = 0; }
        }
      }
      if (a.state === 'walking' && !a.path.length) { a.state = 'serving'; a.car.phase = 'serving'; s.waits += a.car.wait; s.waited += 1; }
      if (a.state === 'serving' && a.car.phase === 'leaving') { a.state = 'idle'; a.car = null; a.still = 0; a.slow = 0; go(a, a.rest.x, a.rest.y); }
      if (a.state === 'idle') {
        a.still = a.path.length ? 0 : a.still + dt;
        const next = s.cars.filter((c) => c.phase === 'waiting' && !c.by).sort((p, q) => q.wait - p.wait)[0];
        if (next) {
          // Most of the time people react quickly. Now and then nobody notices, which is what the camera is for.
          if (!a.slow) a.slow = s.t + (r() < 0.16 ? 130 + r() * 60 : 4 + r() * 22);
          if (s.t >= a.slow) { next.by = a; a.car = next; a.state = 'walking'; a.still = 0; a.slow = 0; const b = BAYS[next.bay]; go(a, STOP_X + 1.4, b.isl + (b.y < b.isl ? -1.05 : 1.05)); }
        } else a.slow = 0;
      }
    }
    return s;
  }
  return { state: s, step, setStaff, setRate };
}

/** Average wait and share of cars waiting over the limit, for one to four attendants, over simulated days. */
export function compareStaff(perHour) {
  return [1, 2, 3, 4].map((staff) => {
    let waits = 0; let n = 0; let late = 0; let passed = 0; let arrived = 0;
    for (let seed = 1; seed <= 3; seed++) {
      const f = createForecourt({ staff, perHour, seed: seed * 97 });
      for (let i = 0; i < 21600; i++) f.step(2);
      waits += f.state.waits; n += f.state.waited; late += f.state.late; passed += f.state.passed; arrived += f.state.arrived;
    }
    return { staff, wait: waits / Math.max(1, n), late: Math.min(1, late / Math.max(1, n)), passed: passed / Math.max(1, arrived) };
  });
}
