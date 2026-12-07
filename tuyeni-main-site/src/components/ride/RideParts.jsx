import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Clock, ShieldCheck, Wallet, Route, Headphones, Share2, Plus, Minus } from 'lucide-react';
import { ehailingLink, EHAILING_URL } from '../../config.js';
import { CITIES, RIDE_TYPES, STEPS, WHY, DRIVER_PERKS, FAQS, rateLine } from '../../data/ride.js';
import driverImg from '../../assets/ride/driver.webp';
import nightImg from '../../assets/ride/hero-night.webp';

export const cx = (...a) => a.filter(Boolean).join(' ');

/** Every e-hailing CTA opens the ride site in a new tab. */
export function RideLink({ path = '', className, children, arrow = true }) {
  return (
    <a href={path === '' ? EHAILING_URL : ehailingLink(path)} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      {arrow && <ArrowUpRight className="size-4" aria-hidden />}
    </a>
  );
}

export const Kicker = ({ children }) => (
  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ride-accent">{children}</p>
);

/** Pills + split card, as on the ride site. `compact` stacks it for the home panel. */
export function ClassBrowser({ compact = false, dense = false }) {
  const [active, setActive] = useState('economy');
  const cur = RIDE_TYPES.find((r) => r.id === active) || RIDE_TYPES[0];
  return (
    <div className="ride-skin rounded-[20px] border border-ride-line p-4 sm:p-5">
      <div className="flex flex-wrap gap-2">
        {RIDE_TYPES.map((r) => (
          <button key={r.id} type="button" onClick={() => setActive(r.id)} aria-pressed={active === r.id}
            className={cx('rounded-full border px-3.5 py-1.5 text-sm transition-colors', active === r.id ? 'border-ride-accent bg-ride-bg text-ride-fg' : 'border-ride-line text-ride-muted hover:border-ride-line-strong')}>
            {r.name}
          </button>
        ))}
      </div>
      <div className={cx('mt-4 grid overflow-hidden rounded-2xl border border-ride-line bg-ride-bg', compact ? '' : 'lg:grid-cols-2')}>
        <img key={cur.id} src={cur.image} alt={cur.imageAlt} loading="eager" decoding="sync" className={cx('w-full object-cover', compact ? 'h-52 sm:h-60' : 'h-64 lg:h-full')} />
        <div className={cx('flex flex-col justify-center', compact ? 'p-5 sm:p-6' : 'p-6 sm:p-10')}>
          <p className="text-xs uppercase tracking-[0.18em] text-ride-accent">{cur.kicker}</p>
          <h3 className={cx('mt-2 font-semibold', compact ? 'text-2xl' : 'text-3xl')}>{cur.name}</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ride-muted">{cur.description}</p>
          <p className="mt-4 font-rdisplay text-base tabular-nums sm:text-lg">{rateLine(cur)}</p>
          <p className="mt-1 text-xs text-ride-faint">
            {cur.seats} seats · minimum N${cur.min}
            {cur.id === 'suv' ? ' · highest running cost on the app' : ''}
          </p>
          {!dense && (
            <RideLink path="/#play" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ride-accent" arrow={false}>
              Price this ride <ArrowRight className="size-4" />
            </RideLink>
          )}
        </div>
      </div>
    </div>
  );
}

/** All seven classes as a card grid, with the ride site's photos. */
export function ClassGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {RIDE_TYPES.map((r) => (
        <article key={r.id} className="overflow-hidden rounded-2xl border border-ride-line bg-ride-surface">
          <img src={r.image} alt={r.imageAlt} loading="lazy" className="h-44 w-full object-cover" />
          <div className="p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-ride-accent">{r.kicker}</p>
            <h3 className="mt-1.5 text-xl font-semibold">{r.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ride-muted">{r.description}</p>
            <p className="mt-4 font-rdisplay text-sm tabular-nums">{rateLine(r)}</p>
            <p className="mt-1 text-xs text-ride-faint">{r.seats} seats · minimum N${r.min}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Hero companion: the seven classes as a list card. */
export function ClassList() {
  return (
    <div className="rounded-[24px] border border-ride-line bg-ride-surface/90 p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur">
      <div className="flex items-center justify-between px-3 pb-2 pt-2">
        <p className="text-sm font-semibold">Choose your ride</p>
        <p className="text-xs text-ride-faint">7 classes</p>
      </div>
      <ul className="space-y-1.5">
        {RIDE_TYPES.map((r, i) => (
          <li key={r.id} className={cx('flex items-center gap-3 rounded-xl border p-2 pr-3', i === 0 ? 'border-ride-accent bg-ride-elevated' : 'border-transparent bg-ride-bg/60')}>
            <img src={r.image} alt="" loading="eager" decoding="sync" className="h-11 w-[72px] flex-none rounded-lg object-cover" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium leading-tight">{r.name}</span>
              <span className="block truncate text-xs text-ride-faint">{r.kicker} · {r.seats} seats</span>
            </span>
            <span className="text-right text-xs tabular-nums text-ride-muted">min<br /><span className="font-rdisplay text-sm text-ride-fg">N${r.min}</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HowItWorks() {
  const [active, setActive] = useState(0);
  return (
    <section id="how" className="scroll-mt-20 border-t border-ride-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Kicker>How it works</Kicker>
        <h2 className="mt-3 max-w-xl text-3xl font-semibold sm:text-4xl">Three taps. You’re moving.</h2>
        <p className="mt-3 max-w-xl text-base text-ride-muted">Click a step — the line follows.</p>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.n}>
              <button type="button" onClick={() => setActive(i)}
                className={cx('h-full w-full rounded-2xl border p-6 text-left transition-colors sm:p-7', active === i ? 'border-ride-accent bg-ride-surface' : 'border-ride-line bg-ride-bg hover:border-ride-line-strong')}>
                <p className="font-rdisplay text-sm tabular-nums text-ride-accent">{s.n}</p>
                <h3 className="mt-4 text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ride-muted">{s.body}</p>
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-6 h-1 overflow-hidden rounded-full bg-ride-elevated">
          <div className="h-full bg-ride-accent transition-[width] duration-300" style={{ width: `${((active + 1) / STEPS.length) * 100}%` }} />
        </div>
      </div>
    </section>
  );
}

const NAMIBIA = 'M233.4,651.6 L202.9,612.1 L186.8,573.9 L177.7,523.0 L167.6,485.1 L153.8,404.6 L152.8,342.0 L147.6,313.5 L131.6,292.0 L110.4,248.8 L88.7,186.1 L79.8,153.2 L46.3,102.2 L43.8,62.1 L63.6,52.1 L88.2,43.2 L114.9,44.8 L139.4,68.4 L145.6,64.8 L312.3,62.5 L340.8,87.6 L440.4,95.0 L516.0,73.6 L549.6,61.8 L576.3,64.8 L592.5,76.6 L592.9,80.9 L569.7,92.7 L557.2,92.8 L530.9,113.3 L515.2,91.7 L451.8,110.0 L421.2,111.8 L420.0,298.0 L379.4,299.8 L379.5,452.4 L379.4,645.5 L342.7,672.3 L320.6,676.1 L294.8,666.2 L276.3,662.4 L269.4,640.0 L253.1,625.7 L233.4,651.6 Z';
const GRID_V = [58, 141, 224, 308, 391, 474, 557];
const GRID_H = [94, 199, 303, 408, 512, 616, 710];

export function TownMap({ height = 'h-[460px] sm:h-[540px]' }) {
  const [active, setActive] = useState(CITIES[0]);
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="relative overflow-hidden rounded-2xl border border-ride-line bg-[#071018]">
        <svg viewBox="0 0 640 730" className={cx('w-full', height)} role="img" aria-label="Map of Namibia with Tuyeni towns">
          <defs>
            <linearGradient id="r-land" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#2a4a5e" /><stop offset="55%" stopColor="#1c3548" /><stop offset="100%" stopColor="#152838" /></linearGradient>
            <linearGradient id="r-ocean" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#061018" /><stop offset="100%" stopColor="#0a1520" /></linearGradient>
            <filter id="r-glow" x="-4%" y="-4%" width="108%" height="108%"><feGaussianBlur stdDeviation="2.2" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            <clipPath id="r-clip"><path d={NAMIBIA} /></clipPath>
          </defs>
          <rect width="640" height="730" fill="url(#r-ocean)" />
          {GRID_V.map((x) => <line key={x} x1={x} y1="0" x2={x} y2="730" stroke="#13202c" strokeWidth="1" />)}
          {GRID_H.map((y) => <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="#13202c" strokeWidth="1" />)}
          <path d={NAMIBIA} fill="none" stroke="#00b4db" strokeWidth="7" opacity="0.16" filter="url(#r-glow)" />
          <path d={NAMIBIA} fill="url(#r-land)" stroke="#6aa0b8" strokeWidth="1.8" />
          <g clipPath="url(#r-clip)" opacity="0.7">
            <path d="M263 337 L240 220 L217 94 L207 88" fill="none" stroke="#8bd3e8" strokeWidth="1.3" strokeDasharray="4 6" />
            <path d="M263 337 L290 450 L307 547" fill="none" stroke="#8bd3e8" strokeWidth="1.3" strokeDasharray="4 6" />
            <path d="M263 337 L210 346 L159 343" fill="none" stroke="#8bd3e8" strokeWidth="1.3" strokeDasharray="4 6" />
            <path d="M240 210 L320 150 L374 95" fill="none" stroke="#8bd3e8" strokeWidth="1.2" strokeDasharray="4 6" />
          </g>
          <text x="70" y="400" fill="#4a6578" fontSize="11" letterSpacing="3.2" transform="rotate(-90 70 400)">ATLANTIC OCEAN</text>
          <text x="210" y="28" fill="#4a6578" fontSize="11" letterSpacing="2.4">ANGOLA</text>
          <text x="470" y="360" fill="#4a6578" fontSize="11" letterSpacing="2.4">BOTSWANA</text>
          <text x="248" y="706" fill="#4a6578" fontSize="11" letterSpacing="2.4">SOUTH AFRICA</text>
          <text x="498" y="56" fill="#4a6578" fontSize="10" letterSpacing="1.8">ZAMBEZI</text>
          {CITIES.map((c) => {
            const on = c.name === active.name;
            return (
              <g key={c.name} className="cursor-pointer" onClick={() => setActive(c)} role="button" tabIndex={0} aria-label={c.name} aria-pressed={on}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(c); } }}>
                <circle cx={c.x} cy={c.y} r="14" fill="transparent" />
                {on && (
                  <circle cx={c.x} cy={c.y} r="8" fill="none" stroke="#00b4db" opacity="0.45">
                    <animate attributeName="r" values="6;16;6" dur="2.2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.5;0;0.5" dur="2.2s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle cx={c.x} cy={c.y} r={on ? 5 : 3.4} fill={on ? '#00b4db' : '#f4f7fb'} stroke="#071018" strokeWidth="1.2" />
                {(c.alwaysLabel || on) && (
                  <text x={c.x + c.dx} y={c.y + c.dy} textAnchor={c.label === 'end' ? 'end' : 'start'} fill={on ? '#e8f7fb' : '#c5d2de'} fontSize={on ? 13 : 11} fontFamily="Sora Variable, ui-sans-serif, sans-serif" fontWeight={on ? 600 : 500}>{c.name}</text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <div>
        <ul className="grid grid-cols-2 gap-2">
          {CITIES.map((c) => (
            <li key={c.name}>
              <button type="button" onClick={() => setActive(c)}
                className={cx('flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left transition-colors', c.name === active.name ? 'border-ride-accent bg-ride-elevated' : 'border-ride-line bg-ride-bg hover:border-ride-line-strong')}>
                <span>
                  <span className="block text-sm text-ride-fg">{c.name}</span>
                  <span className="block text-xs text-ride-faint">{c.region}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-2xl border border-ride-line bg-ride-bg p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-ride-faint">{active.region}</p>
          <p className="mt-1 font-rdisplay text-2xl">{active.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-ride-muted">One of eight towns on the Tuyeni network. Open the app to see availability near you.</p>
        </div>
      </div>
    </div>
  );
}

const WHY_ICONS = [Clock, ShieldCheck, Wallet, Route, Headphones, Share2];
export function WhyGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {WHY.map((w, i) => {
        const Ic = WHY_ICONS[i] || ShieldCheck;
        return (
          <article key={w.title} className="rounded-2xl border border-ride-line bg-ride-surface p-6 transition-transform duration-200 hover:-translate-y-1">
            <div className="flex size-10 items-center justify-center rounded-lg bg-ride-elevated text-ride-accent"><Ic className="size-5" strokeWidth={1.75} /></div>
            <h3 className="mt-4 text-lg font-medium">{w.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ride-muted">{w.body}</p>
          </article>
        );
      })}
    </div>
  );
}

export function DriveBlock() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="overflow-hidden rounded-2xl border border-ride-line">
        <img src={driverImg} alt="A Tuyeni driver standing beside a sedan at dusk" loading="lazy" className="h-[340px] w-full object-cover object-top sm:h-[460px]" />
      </div>
      <div>
        <Kicker>Drive</Kicker>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Drive with Tuyeni.</h2>
        <p className="mt-3 text-base font-medium text-ride-accent">Choose your hours. Pick your town.</p>
        <ul className="mt-6 space-y-4">
          {DRIVER_PERKS.map((p) => (
            <li key={p.title} className="border-l-2 border-ride-accent/60 pl-4">
              <p className="text-sm font-medium text-ride-fg">{p.title}</p>
              <p className="mt-1 text-sm text-ride-muted">{p.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <RideLink path="/drive" className="ride-btn ride-btn-solid">Drive with Tuyeni</RideLink>
        </div>
      </div>
    </div>
  );
}

export function FaqList({ className }) {
  const [open, setOpen] = useState(0);
  return (
    <div className={cx('divide-y divide-ride-line border-y border-ride-line', className)}>
      {FAQS.map((f, i) => (
        <div key={f.q}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left">
            <span className="font-rdisplay text-base font-medium sm:text-lg">{f.q}</span>
            {open === i ? <Minus className="size-4 flex-none text-ride-muted" /> : <Plus className="size-4 flex-none text-ride-muted" />}
          </button>
          {open === i && <p className="max-w-2xl pb-6 text-sm leading-relaxed text-ride-muted">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

export function StoreBadges() {
  const cls = 'inline-flex h-12 min-w-[168px] items-center gap-3 rounded-xl border border-ride-line bg-ride-bg px-4 text-ride-fg transition-colors hover:border-ride-line-strong';
  return (
    <div className="flex flex-wrap gap-3">
      <a href="#" className={cls}>
        <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden><path d="M16.37 12.64c.03-2.1 1.72-3.11 1.8-3.16-1-1.45-2.52-1.65-3.05-1.67-1.28-.13-2.52.76-3.17.76-.66 0-1.67-.74-2.75-.72-1.4.02-2.7.82-3.42 2.09-1.47 2.55-.37 6.32 1.05 8.39.7 1.01 1.52 2.15 2.6 2.11 1.05-.04 1.45-.68 2.72-.68 1.26 0 1.62.68 2.74.66 1.14-.02 1.86-1.03 2.55-2.05.81-1.17 1.14-2.31 1.16-2.37-.03-.01-2.2-.84-2.23-3.36zM14.7 6.5c.57-.7.96-1.67.85-2.64-.82.03-1.83.55-2.42 1.24-.53.61-1 1.61-.88 2.55.93.07 1.88-.47 2.45-1.15z" /></svg>
        <span className="text-left leading-tight"><span className="block text-[10px] uppercase tracking-wider text-ride-muted">Download on the</span><span className="block text-sm font-medium">App Store</span></span>
      </a>
      <a href="#" className={cls}>
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden><path fill="currentColor" d="M4 3.5v17l12.5-8.5L4 3.5zm13.2 5.2-2.3 1.6 2.3 1.6 3.3-1.9-3.3-1.3zM5.2 20.7 15 14.2 12.4 12.4 5.2 20.7zM5.2 3.3 12.4 11.6 15 9.8 5.2 3.3z" /></svg>
        <span className="text-left leading-tight"><span className="block text-[10px] uppercase tracking-wider text-ride-muted">Get it on</span><span className="block text-sm font-medium">Google Play</span></span>
      </a>
    </div>
  );
}

export { nightImg };
