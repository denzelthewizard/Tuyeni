import { useEffect, useMemo, useRef, useState } from 'react';
import { createForecourt, compareStaff, BAYS, STOP_X, LIMIT } from '../lens/forecourt.js';

const SPEED = 10; // simulated seconds per real second
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const wait = (s) => (s < 60 ? `${Math.round(s)} s` : `${Math.floor(s / 60)} min ${Math.round(s % 60) === 60 ? 59 : Math.round(s % 60)} s`);
const PAINT = [['#F4F8FF', '#C9D8EE', '#A9BEDD'], ['#8FA9D3', '#6F8BBB', '#5672A5'], ['#2F67C9', '#2452A8', '#1B418A']];

/** Draws one frame of the station from a high camera, with what Lens reads laid over it. */
function draw(ctx, W, H, s, time) {
  const u = Math.max(13.5, Math.min(30, W / 32));
  const iso = (x, y, z = 0) => [W / 2 + ((x - y) - 5) * 0.866 * u, H / 2 + ((x + y) * 0.5 - 12.4 - z) * u];
  const poly = (pts, fill, stroke, lw = 1) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (x0, y0, x1, y1, z0, z1, [top, right, left], edge) => {
    poly([iso(x0, y1, z0), iso(x1, y1, z0), iso(x1, y1, z1), iso(x0, y1, z1)], left, edge);
    poly([iso(x1, y0, z0), iso(x1, y1, z0), iso(x1, y1, z1), iso(x1, y0, z1)], right, edge);
    poly([iso(x0, y0, z1), iso(x1, y0, z1), iso(x1, y1, z1), iso(x0, y1, z1)], top, edge);
  };
  ctx.fillStyle = '#0A1F4A'; ctx.fillRect(0, 0, W, H);
  poly([iso(-14, -1.5), iso(46, -1.5), iso(46, 22.5), iso(-14, 22.5)], '#10295D');
  ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = 1;
  for (const y of [6, 11, 16]) { ctx.beginPath(); ctx.moveTo(...iso(-14, y)); ctx.lineTo(...iso(46, y)); ctx.stroke(); }
  for (const b of BAYS) poly([iso(12.2, b.y - 1.5), iso(18, b.y - 1.5), iso(18, b.y + 1.5), iso(12.2, b.y + 1.5)], 'rgba(61,212,245,0.05)', 'rgba(61,212,245,0.28)');
  // shop at the back
  box(6, -8, 22, -2.5, 0, 3.4, ['#23458C', '#1A3978', '#16326C'], 'rgba(150,200,255,0.25)');
  for (let i = 0; i < 5; i++) poly([iso(7.2 + i * 3, -2.5, 0.5), iso(9.2 + i * 3, -2.5, 0.5), iso(9.2 + i * 3, -2.5, 2.4), iso(7.2 + i * 3, -2.5, 2.4)], 'rgba(190,225,255,0.55)');

  const things = [];
  for (const y of [6, 16]) {
    things.push({ d: 12 + y - 1.5, f: () => box(11.6, y - 0.55, 18.6, y + 0.55, 0, 0.2, ['#33589F', '#274A8C', '#21417F']) });
    things.push({ d: STOP_X + y, f: () => { box(STOP_X - 0.5, y - 0.38, STOP_X + 0.5, y + 0.38, 0.2, 1.9, ['#E8F1FF', '#B9CCE8', '#D5E3F7']); poly([iso(STOP_X - 0.3, y + 0.38, 1.2), iso(STOP_X + 0.3, y + 0.38, 1.2), iso(STOP_X + 0.3, y + 0.38, 1.65), iso(STOP_X - 0.3, y + 0.38, 1.65)], '#1A5FE8'); } });
  }
  for (const c of s.cars) {
    const y = BAYS[c.bay].y; const P = PAINT[c.kind];
    things.push({ d: c.x + y, f: () => {
      const hot = c.phase === 'waiting' && c.wait >= LIMIT;
      if (hot) { const k = 0.55 + 0.45 * Math.sin(time * 5); poly([iso(c.x - 2.8, y - 1.4), iso(c.x + 2.8, y - 1.4), iso(c.x + 2.8, y + 1.4), iso(c.x - 2.8, y + 1.4)], `rgba(230,80,35,${0.25 + 0.25 * k})`, '#FF6A3D', 2); } else poly([iso(c.x - 2.3, y - 1.05), iso(c.x + 2.35, y - 1.05), iso(c.x + 2.35, y + 1.15), iso(c.x - 2.3, y + 1.15)], 'rgba(4,14,38,0.45)');
      box(c.x - 2.1, y - 0.9, c.x + 2.1, y + 0.9, 0.3, 0.95, P);
      box(c.x - 1.6, y - 0.76, c.x + 0.8, y + 0.76, 0.95, 1.5, [P[0], '#28406F', '#1E335E']);
      for (const wx of [-1.3, 1.3]) { const [a, b] = iso(c.x + wx, y + 0.92, 0.33); ctx.beginPath(); ctx.ellipse(a, b, u * 0.27, u * 0.33, 0, 0, 7); ctx.fillStyle = '#071531'; ctx.fill(); }
      if (c.phase !== 'arriving' && c.phase !== 'leaving') { const e = hot ? '#FF8A63' : '#3DD4F5'; poly([iso(c.x - 2.1, y + 0.9, 0.3), iso(c.x + 2.1, y + 0.9, 0.3), iso(c.x + 2.1, y - 0.9, 0.3), iso(c.x + 2.1, y - 0.9, 0.95), iso(c.x + 0.8, y - 0.76, 1.5), iso(c.x - 1.6, y - 0.76, 1.5), iso(c.x - 2.1, y - 0.9, 0.95), iso(c.x - 2.1, y + 0.9, 0.95)], null, e, 1.4); }
    } });
  }
  for (const a of s.crew) {
    things.push({ d: a.x + a.y + 0.4, f: () => {
      const [bx, by] = iso(a.x, a.y); const h = 1.95 * u; const moving = a.path.length > 0;
      const sw = moving ? Math.sin(time * 11 + a.id) * 0.13 * h : 0.06 * h; const hot = a.state === 'idle' && a.still >= LIMIT;
      const col = hot ? '#FFB199' : '#3DD4F5';
      ctx.beginPath(); ctx.ellipse(bx, by, 0.5 * u, 0.25 * u, 0, 0, 7); ctx.fillStyle = 'rgba(61,212,245,0.25)'; ctx.fill();
      const hip = [bx, by - 0.48 * h]; const nk = [bx, by - 0.82 * h]; const j = [[bx - sw, by], [bx + sw, by - (moving ? 0.03 * h : 0)], hip, nk, [bx - 0.14 * h, by - 0.8 * h], [bx + 0.14 * h, by - 0.8 * h]];
      const reach = a.state === 'serving' ? -0.62 : -0.45;
      const hands = [[bx - 0.17 * h - sw * 0.4, by + reach * h], [bx + 0.17 * h + sw * 0.4, by - 0.45 * h]];
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const limbs = () => { ctx.beginPath(); ctx.moveTo(...j[0]); ctx.lineTo(...hip); ctx.lineTo(...j[1]); ctx.moveTo(...hip); ctx.lineTo(...nk); ctx.moveTo(...hands[0]); ctx.lineTo(...j[4]); ctx.lineTo(...j[5]); ctx.lineTo(...hands[1]); ctx.stroke(); };
      ctx.strokeStyle = '#1A5FE8'; ctx.lineWidth = 0.2 * h; limbs();
      ctx.beginPath(); ctx.arc(bx, by - 0.95 * h, 0.115 * h, 0, 7); ctx.fillStyle = '#1A5FE8'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.strokeStyle = 'rgba(225,247,255,0.95)'; ctx.lineWidth = 1.2; limbs();
      for (const p of [...j, ...hands]) { ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(1.5, u * 0.09), 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); }
    } });
  }
  things.sort((a, b) => a.d - b.d).forEach((t) => t.f());
  // canopy, drawn as lines so the work under it stays visible
  const z = 5.2; const cy = 'rgba(150,215,255,0.35)';
  poly([iso(10, 1), iso(20, 1), iso(20, 21), iso(10, 21)].map((p) => [p[0], p[1] - z * u]), 'rgba(61,212,245,0.035)', cy, 1.2);
  for (const [x, y] of [[11, 6], [19, 6], [11, 16], [19, 16]]) { ctx.beginPath(); ctx.moveTo(...iso(x, y, 0.2)); ctx.lineTo(...iso(x, y, z)); ctx.strokeStyle = cy; ctx.lineWidth = 2; ctx.stroke(); }

  const fs = W < 520 ? 12 : 14;
  const pill = (text, x, y, bg, fg = '#fff') => { ctx.font = `600 ${fs}px "Archivo Variable", sans-serif`; const w = ctx.measureText(text).width + 14; const X = Math.max(4, Math.min(W - w - 4, x - w / 2)); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(X, y - fs - 8, w, fs + 9, 4); ctx.fill(); ctx.fillStyle = fg; ctx.fillText(text, X + 7, y - 6); };
  for (const a of s.crew) if (a.state === 'idle' && a.still >= 30) { const [x, y] = iso(a.x, a.y, 2.35); pill(`Idle ${mmss(a.still)}`, x, y, a.still >= LIMIT ? '#C93A16' : 'rgba(7,21,49,0.9)'); }
  for (const c of s.cars) {
    if (c.phase !== 'waiting' && c.phase !== 'serving') continue;
    const [x, y] = iso(c.x - 0.6, BAYS[c.bay].y, 1.9);
    if (c.phase === 'waiting') pill(`Waiting ${mmss(c.wait)}`, x, y, c.wait >= LIMIT ? '#C93A16' : '#fff', c.wait >= LIMIT ? '#fff' : '#0A1F4A'); else pill(`Fuelling ${mmss(c.serve)}`, x, y, 'rgba(7,21,49,0.9)');
  }
}

export default function ForecourtScene() {
  const canvas = useRef(null); const sim = useRef(null);
  const [staff, setStaff] = useState(2);
  const [rate, setRate] = useState(25);
  const [playing, setPlaying] = useState(() => !(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches));
  const [view, setView] = useState({ served: 0, wait: 0, late: 0, passed: 0, alerts: [], t: 0 });
  const compare = useMemo(() => compareStaff(rate), [rate]);
  const worst = Math.max(...compare.map((c) => c.wait), 1);

  if (!sim.current) { sim.current = createForecourt({ staff: 2, perHour: 25, seed: 2779 }); /* opens with a car close to two minutes and an attendant standing by */ for (let i = 0; i < 1500; i++) sim.current.step(0.5); }

  useEffect(() => { sim.current.setStaff(staff); }, [staff]);
  useEffect(() => { sim.current.setRate(rate); }, [rate]);

  useEffect(() => {
    const el = canvas.current; const ctx = el.getContext('2d'); let raf = 0; let last = 0; let pushed = 0; let on = false; let W = 0; let H = 0;
    const push = () => { const s = sim.current.state; setView({ served: s.served, wait: s.waited ? s.waits / s.waited : 0, late: s.late, passed: s.passed, alerts: s.alerts.slice(0, 4), t: s.t }); };
    const size = () => { const r = el.getBoundingClientRect(); const d = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height; el.width = W * d; el.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw(ctx, W, H, sim.current.state, 0); };
    const frame = (t) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.1, last ? (t - last) / 1000 : 0); last = t;
      const n = Math.max(1, Math.ceil((dt * SPEED) / 0.25)); for (let i = 0; i < n; i++) sim.current.step((dt * SPEED) / n);
      draw(ctx, W, H, sim.current.state, t / 1000);
      if (t - pushed > 300) { pushed = t; push(); }
    };
    const run = () => { cancelAnimationFrame(raf); last = 0; if (playing && on) raf = requestAnimationFrame(frame); };
    const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; run(); }); io.observe(el);
    push();
    document.fonts?.ready.then(() => { if (W) draw(ctx, W, H, sim.current.state, 0); });
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [playing]);

  return (
    <div>
      <div className="grid overflow-hidden rounded-[6px] bg-navy text-white lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="relative lg:min-h-[600px]">
          <canvas ref={canvas} className="block h-[400px] w-full sm:h-[520px] lg:absolute lg:inset-0 lg:h-full" role="img" aria-label="Simulated filling station seen from a high camera. Four pumps, cars arriving, attendants serving them, with waiting times shown." />
          <span className="absolute left-3 top-3 rounded-[4px] bg-white px-3 py-1.5 text-[14px] font-semibold text-navy sm:left-4 sm:top-4">Simulation, ten times real speed</span>
          <button type="button" onClick={() => setPlaying(!playing)} className="on-blue absolute bottom-3 left-3 min-h-[44px] rounded-[5px] bg-royal px-4 font-semibold hover:bg-deep sm:bottom-4 sm:left-4">{playing ? 'Pause' : 'Play'}</button>
        </div>
        <div className="on-blue flex flex-col gap-6 p-5 sm:p-7">
          <fieldset>
            <legend className="font-semibold">Attendants on shift</legend>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((n) => <button key={n} type="button" aria-pressed={staff === n} onClick={() => setStaff(n)} className={`tnum min-h-[44px] rounded-[5px] text-[18px] font-semibold ${staff === n ? 'bg-white text-navy' : 'bg-white/15 hover:bg-white/25'}`}>{n}</button>)}
            </div>
          </fieldset>
          <div>
            <label htmlFor="rate" className="flex justify-between font-semibold"><span>Cars an hour</span><span className="tnum">{rate}</span></label>
            <input id="rate" type="range" min="10" max="60" step="5" value={rate} onChange={(e) => setRate(+e.target.value)} className="on-navy" style={{ '--v': `${((rate - 10) / 50) * 100}%` }} />
          </div>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-3 border-t border-white/20 pt-5">
            {[['Cars served', view.served], ['Average wait', wait(view.wait)], ['Waited over 2 min', view.late], ['Drove off, pumps full', view.passed]].map(([k, v]) => <div key={k}><dt className="text-[14px] text-white/80">{k}</dt><dd className="tnum text-[22px] font-semibold">{v}</dd></div>)}
          </dl>
          <div className="min-h-[190px] border-t border-white/20 pt-5">
            <h3 className="font-semibold">What Lens would raise</h3>
            {view.alerts.length === 0 ? <p className="mt-2 text-white/80">Nothing yet.</p> : (
              <ul className="mt-3 space-y-2.5">
                {view.alerts.slice(0, 3).map((a) => (
                  <li key={a.id} className="flex gap-3 text-[15px] leading-snug"><span className="mt-1.5 h-2 w-2 flex-none rounded-full bg-[#FF6A3D]" /><span><span className="block font-semibold">{a.title}</span><span className="text-white/80">{a.detail}, {view.t - a.t < 60 ? "just now" : `${Math.floor((view.t - a.t) / 60)} min ago`}</span></span></li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h3 className="t3 !text-[30px]">How many people does this station need?</h3>
          <p className="copy mt-4">Once waiting is measured, that stops being an argument. This runs the same station for 36 hours with one, two, three and four attendants, at {rate} cars an hour.</p>
        </div>
        <table className="w-full text-left text-navy">
          <caption className="sr-only">Simulated average wait by number of attendants at {rate} cars an hour</caption>
          <thead><tr className="text-[15px]"><th className="whitespace-nowrap pb-3 pr-6 font-semibold">On shift</th><th className="w-full pb-3 font-semibold">Average wait</th><th className="whitespace-nowrap pb-3 pl-4 text-right font-semibold">Over 2 min</th></tr></thead>
          <tbody>
            {compare.map((c) => (
              <tr key={c.staff} className={`border-t border-line ${c.staff === staff ? 'font-semibold' : ''}`}>
                <td className="tnum py-3 pr-3">{c.staff}</td>
                <td className="py-3"><span className="tnum block">{wait(c.wait)}</span><span className="mt-1 block h-2.5 rounded-[3px]" style={{ width: `${Math.max(2, (c.wait / worst) * 100)}%`, background: c.staff === staff ? '#1A5FE8' : '#A9C7F9' }} /></td>
                <td className="tnum py-3 pl-4 text-right">{Math.round(c.late * 100)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small mt-6">Invented numbers, not a real station. On a real site these come from the cameras.</p>
    </div>
  );
}
