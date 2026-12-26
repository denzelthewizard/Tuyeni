import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import Icon from './Icons.jsx';
import { ehailingLink, EHAILING_URL } from '../config.js';
import { CITIES, RIDE_TYPES, FAQS, rateLine } from '../data/ride.js';

/** Every e-hailing action opens the ride site in a new tab. */
export function RideLink({ path = '', className = 'link', children }) {
  return (
    <a href={path === '' ? EHAILING_URL : ehailingLink(path)} target="_blank" rel="noopener noreferrer" className={className}>
      {children}<Icon name="external" className="h-4 w-4" />
    </a>
  );
}

/** Second row of navigation on the e-hailing pages. */
export function RideNav() {
  const c = ({ isActive }) => `inline-flex min-h-[44px] items-center font-medium ${isActive ? 'text-royal' : 'text-navy hover:text-royal'}`;
  const x = 'inline-flex min-h-[44px] items-center gap-1 font-medium text-navy hover:text-royal';
  return (
    <nav aria-label="E-hailing" className="bg-wash">
      <div className="wrap flex items-center gap-6 overflow-x-auto whitespace-nowrap text-[15px]">
        <NavLink to="/rides" className={c}>E-hailing</NavLink>
        <NavLink to="/services" className={c}>Ride types</NavLink>
        <NavLink to="/faq" className={c}>Questions</NavLink>
        <NavLink to="/drive-with-us" className={c}>Drive with us</NavLink>
        <a href={EHAILING_URL} target="_blank" rel="noopener noreferrer" className={`${x} ml-auto`}>Get a ride<Icon name="external" className="h-3.5 w-3.5" /></a>
      </div>
    </nav>
  );
}

const total = (r, km, min) => Math.max(r.min, r.base + r.perKm * km + r.perMin * min);

/** Pick a class, see the car, and price a trip on the published rates. */
export function ClassPicker({ calculator = false }) {
  const [id, setId] = useState('economy');
  const [km, setKm] = useState(8);
  const [min, setMin] = useState(14);
  const r = RIDE_TYPES.find((x) => x.id === id);
  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <div className="flex w-max gap-1 border-b border-line sm:w-full">
          {RIDE_TYPES.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)}
              className={`-mb-px min-h-[48px] border-b-[3px] px-4 text-[17px] font-semibold transition-colors sm:flex-1 ${x.id === id ? 'border-royal text-royal' : 'border-transparent text-navy hover:text-royal'}`}>
              {x.name}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
        <img key={r.id} src={r.image} alt={r.imageAlt} width="1100" height="619" className="aspect-[16/9] w-full rounded-[6px] object-cover" />
        <div className="flex flex-col justify-center">
          <h3 className="t2 !text-[36px]">{r.name}</h3>
          <p className="copy mt-4">{r.description}</p>
          <p className="tnum mt-5 font-semibold text-navy">{rateLine(r)}</p>
          <p className="small tnum mt-1">{r.seats} seats, minimum fare N${r.min}</p>
          {calculator && (
            <div className="mt-7 border-t border-line pt-5">
              <label htmlFor="km" className="flex justify-between text-navy"><span>Distance</span><span className="tnum font-semibold">{km} km</span></label>
              <input id="km" type="range" min="1" max="60" value={km} style={{ '--v': `${((km - 1) / 59) * 100}%` }} onChange={(e) => setKm(+e.target.value)} />
              <label htmlFor="mins" className="mt-2 flex justify-between text-navy"><span>Time</span><span className="tnum font-semibold">{min} min</span></label>
              <input id="mins" type="range" min="2" max="90" value={min} style={{ '--v': `${((min - 2) / 88) * 100}%` }} onChange={(e) => setMin(+e.target.value)} />
              <p className="mt-4 flex items-baseline justify-between" aria-live="polite"><span className="font-semibold text-navy">About</span><span className="tnum t2 !text-[44px]">N${total(r, km, min).toFixed(2)}</span></p>
              <p className="small mt-2">Worked out from the rates above. The app shows the fare before you confirm.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ClassGrid() {
  return (
    <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {RIDE_TYPES.map((r) => (
        <article key={r.id}>
          <img src={r.image} alt={r.imageAlt} width="1100" height="619" loading="lazy" className="aspect-[16/9] w-full rounded-[6px] object-cover" />
          <h2 className="t3 mt-5">{r.name}</h2>
          <p className="mt-2 text-[16px]">{r.description}</p>
          <p className="tnum mt-4 font-semibold text-navy">{rateLine(r)}</p>
          <p className="small tnum">{r.seats} seats, minimum fare N${r.min}</p>
        </article>
      ))}
    </div>
  );
}

const NAMIBIA = 'M233.4,651.6 L202.9,612.1 L186.8,573.9 L177.7,523.0 L167.6,485.1 L153.8,404.6 L152.8,342.0 L147.6,313.5 L131.6,292.0 L110.4,248.8 L88.7,186.1 L79.8,153.2 L46.3,102.2 L43.8,62.1 L63.6,52.1 L88.2,43.2 L114.9,44.8 L139.4,68.4 L145.6,64.8 L312.3,62.5 L340.8,87.6 L440.4,95.0 L516.0,73.6 L549.6,61.8 L576.3,64.8 L592.5,76.6 L592.9,80.9 L569.7,92.7 L557.2,92.8 L530.9,113.3 L515.2,91.7 L451.8,110.0 L421.2,111.8 L420.0,298.0 L379.4,299.8 L379.5,452.4 L379.4,645.5 L342.7,672.3 L320.6,676.1 L294.8,666.2 L276.3,662.4 L269.4,640.0 L253.1,625.7 L233.4,651.6 Z';
const DARK = '#0A1F4A';

export function TownMap() {
  const [on, setOn] = useState('Windhoek');
  const cur = CITIES.find((c) => c.name === on);
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
      <svg viewBox="20 30 590 660" className="mx-auto max-h-[620px] w-full" role="img" aria-label="Map of Namibia showing the eight launch towns">
        <path d={NAMIBIA} fill="#1A5FE8" />
        <g fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.6">
          <path d="M263 337 L240 220 L217 94 L207 88" /><path d="M263 337 L290 450 L307 547" /><path d="M263 337 L210 346 L159 343" /><path d="M240 210 L320 150 L374 95" />
        </g>
        {CITIES.map((c) => {
          const a = c.name === on;
          // Labels that would run off the land are moved: Keetmanshoop past the border, Rundu under its dot.
          const at = c.name === 'Keetmanshoop' ? { x: 392, y: c.y + 6, a: 'start', f: DARK }
            : c.name === 'Rundu' ? { x: c.x - 6, y: c.y + 32, a: 'middle', f: '#fff' }
              : { x: c.x + c.dx * 1.5, y: c.y + c.dy, a: c.label === 'end' ? 'end' : 'start', f: c.region === 'Erongo' ? DARK : '#fff' };
          return (
            <g key={c.name} className="cursor-pointer" onClick={() => setOn(c.name)}>
              <circle cx={c.x} cy={c.y} r="16" fill="transparent" />
              <circle cx={c.x} cy={c.y} r={a ? 9 : 5} fill={a ? '#3DD4F5' : '#fff'} stroke={DARK} strokeWidth={a ? 2.5 : 0} />
              {(c.alwaysLabel || a) && <text x={at.x} y={at.y} textAnchor={at.a} fontSize="19" fontWeight={a ? 700 : 500} fill={at.f}>{c.name}</text>}
            </g>
          );
        })}
      </svg>
      <div>
        <ul className="grid sm:grid-cols-2 sm:gap-x-8">
          {CITIES.map((c) => (
            <li key={c.name} className="border-t border-line">
              <button type="button" aria-pressed={c.name === on} onClick={() => setOn(c.name)} className="flex min-h-[56px] w-full items-center justify-between gap-4 text-left">
                <span className={`font-semibold ${c.name === on ? 'text-royal' : 'text-navy'}`}>{c.name}</span><span className="small">{c.region}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="copy mt-6 border-t border-line pt-6"><strong className="font-semibold text-navy">{cur.name}</strong> is one of eight towns on the Tuyeni network. Open the app to see availability near you.</p>
      </div>
    </div>
  );
}

export function FaqList() {
  return (
    <div className="border-b border-line">
      {FAQS.map((f, i) => (
        <details key={f.q} open={i === 0} className="group border-t border-line">
          <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-[20px] font-semibold text-navy [&::-webkit-details-marker]:hidden">
            {f.q}<Icon name="plus" className="h-5 w-5 flex-none text-royal transition-transform group-open:rotate-45" />
          </summary>
          <p className="copy pb-7">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export const FaqMore = () => (
  <p className="copy mt-8">Don’t see yours? <Link to="/contact" className="link">Contact us</Link> or read the <RideLink path="/faq">full list on the ride site</RideLink>.</p>
);

// Store links stay placeholders until real listings exist.
export function StoreBadges() {
  const cls = 'inline-flex h-14 min-w-[176px] items-center gap-3 rounded-[6px] bg-navy px-5 text-white transition-colors hover:bg-deep';
  return (
    <div className="flex flex-wrap gap-3">
      <a href="#" className={cls}>
        <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden><path d="M16.37 12.64c.03-2.1 1.72-3.11 1.8-3.16-1-1.45-2.52-1.65-3.05-1.67-1.28-.13-2.52.76-3.17.76-.66 0-1.67-.74-2.75-.72-1.4.02-2.7.82-3.42 2.09-1.47 2.55-.37 6.32 1.05 8.39.7 1.01 1.52 2.15 2.6 2.11 1.05-.04 1.45-.68 2.72-.68 1.26 0 1.62.68 2.74.66 1.14-.02 1.86-1.03 2.55-2.05.81-1.17 1.14-2.31 1.16-2.37-.03-.01-2.2-.84-2.23-3.36zM14.7 6.5c.57-.7.96-1.67.85-2.64-.82.03-1.83.55-2.42 1.24-.53.61-1 1.61-.88 2.55.93.07 1.88-.47 2.45-1.15z" /></svg>
        <span className="text-left leading-tight"><span className="block text-[12px] text-white/80">Download on the</span><span className="block text-[16px] font-semibold">App Store</span></span>
      </a>
      <a href="#" className={cls}>
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden><path fill="currentColor" d="M4 3.5v17l12.5-8.5L4 3.5zm13.2 5.2-2.3 1.6 2.3 1.6 3.3-1.9-3.3-1.3zM5.2 20.7 15 14.2 12.4 12.4 5.2 20.7zM5.2 3.3 12.4 11.6 15 9.8 5.2 3.3z" /></svg>
        <span className="text-left leading-tight"><span className="block text-[12px] text-white/80">Get it on</span><span className="block text-[16px] font-semibold">Google Play</span></span>
      </a>
    </div>
  );
}

