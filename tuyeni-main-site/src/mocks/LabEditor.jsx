import Scaled from './Scaled.jsx';

// Decorative editor window for Tuyeni Lab: custom software, written to fit a business.
const C = { k: '#7FB2FF', s: '#3DD4F5', c: '#5D6778', p: '#E7EDF4', f: '#B9C7FF', n: '#A3ABB8' };
const lines = [
  [['// Software made to fit the way a business works.', C.c]],
  [],
  [['const ', C.k], ['business', C.p], [' = {', C.n]],
  [['  based: ', C.n], ["'Windhoek'", C.s], [',', C.n]],
  [['  works: [', C.n], ["'bookings'", C.s], [', ', C.n], ["'stock'", C.s], [', ', C.n], ["'invoices'", C.s], ['],', C.n]],
  [['  records: ', C.n], ["'yours'", C.s], [',', C.n]],
  [['};', C.n]],
  [],
  [['export function ', C.k], ['build', C.f], ['(', C.n], ['brief', C.p], [') {', C.n]],
  [['  const ', C.k], ['plan', C.p], [' = ', C.n], ['listen', C.f], ['(', C.n], ['business', C.p], [', ', C.n], ['brief', C.p], [');', C.n]],
  [['  return ', C.k], ['ship', C.f], ['(', C.n], ['plan', C.p], [', { ', C.n], ['fit: ', C.n], ['true', C.k], [' });', C.n]],
  [['}', C.n]],
];

function Editor() {
  return (
    <div className="h-full w-full overflow-hidden rounded-[16px] border border-white/10 bg-[#0B111C] font-mono text-[13px]">
      <div className="flex items-center gap-4 border-b border-white/[0.07] bg-[#0E1522] px-4 py-3">
        <span className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-white/15" />)}</span>
        <span className="rounded-[6px] bg-white/[0.06] px-2.5 py-1 font-sans text-[11.5px] text-white/80">fit.js</span>
        <span className="font-sans text-[11.5px] text-white/35">brief.md</span>
        <span className="ml-auto font-sans text-[10.5px] uppercase tracking-[0.18em] text-white/30">Tuyeni Lab</span>
      </div>
      <div className="relative px-0 py-5 leading-[1.85]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.35]" style={{ backgroundImage: 'linear-gradient(rgba(61,212,245,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(61,212,245,0.06) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        {lines.map((l, i) => (
          <div key={i} className={`relative flex ${i === 10 ? 'bg-[#1A5FE8]/[0.12]' : ''}`}>
            <span className="w-12 shrink-0 select-none pr-4 text-right text-white/20" style={{ fontVariantNumeric: 'tabular-nums' }}>{i + 1}</span>
            <span className="whitespace-pre">
              {l.map(([t, c], j) => <span key={j} style={{ color: c }}>{t}</span>)}
              {i === 10 && <span className="ml-0.5 inline-block h-[15px] w-[2px] translate-y-[3px] animate-pulse bg-[#3DD4F5] motion-reduce:animate-none" />}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Blueprint() {
  const line = 'rgba(61,212,245,0.45)';
  return (
    <svg viewBox="0 0 360 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="bp-grid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" fill="none" stroke="rgba(61,212,245,0.08)" /></pattern>
      </defs>
      <rect width="360" height="260" rx="14" fill="#0C1626" />
      <rect width="360" height="260" rx="14" fill="url(#bp-grid)" />
      <g fill="none" stroke={line} strokeWidth="1">
        <rect x="28" y="40" width="304" height="190" rx="8" />
        <path d="M28 70H332" />
        <rect x="44" y="86" width="120" height="12" rx="3" />
        <rect x="44" y="108" width="120" height="12" rx="3" />
        <rect x="44" y="130" width="120" height="12" rx="3" />
        <rect x="44" y="196" width="72" height="20" rx="4" />
        <rect x="184" y="86" width="132" height="130" rx="6" strokeDasharray="3 3" />
        <path d="M200 190L224 160L248 172L276 128L300 140" />
      </g>
      <g stroke="rgba(231,237,244,0.35)" strokeWidth="1">
        <path d="M28 26H332M28 22V30M332 22V30" />
        <path d="M346 40V230M342 40H350M342 230H350" />
      </g>
      <g fill="rgba(231,237,244,0.55)" fontFamily="JetBrains Mono Variable, monospace" fontSize="8.5">
        <text x="180" y="20" textAnchor="middle">fits your screen</text>
        <text x="40" y="60">Bookings</text>
        <text x="184" y="80">This week</text>
      </g>
    </svg>
  );
}

export default function LabEditor({ className = '' }) {
  return (
    <figure className={`relative pt-10 sm:pt-16 ${className}`}>
      <div className="absolute right-0 top-0 w-[56%] opacity-90 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
        <Blueprint />
      </div>
      <div className="relative w-[88%] rounded-[20px] bg-white/[0.03] p-1.5 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.85),0_0_0_1px_rgba(231,237,244,0.08)] backdrop-blur-0">
        <Scaled width={620} height={380} max={1.2}><Editor /></Scaled>
      </div>
    </figure>
  );
}
