import Scaled from './Scaled.jsx';
import tMark from '../assets/t-mark.png';

// Illustration of the SiteBook owner view. Every figure here is made up for the picture.
const issues = [
  { area: 'Fuel', title: 'More fuel drawn than the meter explains', where: 'Excavator 02 · Tue', figure: '46 L', note: 'over meter' },
  { area: 'Orders', title: 'Invoice is higher than what was delivered', where: 'Cement order 1042', figure: 'N$ 3 180', note: 'difference' },
  { area: 'Hours', title: 'Clock-ins with no project attached', where: '4 workers · Mon–Wed', figure: '11.5 h', note: 'unassigned' },
];
const hours = [168, 182, 176, 190, 171, 94, 0];
const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const orders = [
  ['Cement 50 kg', '120', '120', '132', true],
  ['Rebar Y12', '2.4 t', '2.4 t', '2.4 t', false],
  ['Diesel', '6 000 L', '6 000 L', '6 000 L', false],
];

function Card({ title, aside, children, className = '' }) {
  return (
    <div className={`rounded-[14px] border border-[#E7EDF4] bg-white p-5 ${className}`}>
      <div className="flex items-baseline justify-between">
        <p className="text-[12px] font-semibold text-[#0E1420]">{title}</p>
        {aside && <p className="text-[11px] text-[#6B7380]">{aside}</p>}
      </div>
      {children}
    </div>
  );
}

function Board({ compact = false, brand = 'SITEBOOK' }) {
  const max = 200;
  return (
    <div className="flex h-full w-full overflow-hidden rounded-[18px] bg-[#F4F7FB] font-sans text-[#0E1420]" style={{ fontVariantNumeric: 'tabular-nums' }}>
      {/* Sidebar */}
      {!compact && <aside className="flex w-[188px] shrink-0 flex-col border-r border-[#E7EDF4] bg-white px-4 py-5">
        <div className="flex items-center gap-2.5 px-2">
          <img src={tMark} alt="" className="h-5 w-5" />
          <span className="text-[13px] font-bold tracking-[0.18em]">{brand}</span>
        </div>
        <div className="mt-6 rounded-[10px] bg-[#F4F7FB] px-3 py-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B7380]">Project</p>
          <p className="mt-0.5 text-[12.5px] font-semibold">Example site</p>
        </div>
        <nav className="mt-5 space-y-0.5 text-[12.5px]">
          {['Owner view', 'Hours and pay', 'Fuel', 'Orders', 'Receipts', 'Budget', 'Exports'].map((n, i) => (
            <div key={n} className={`flex items-center justify-between rounded-[8px] px-3 py-2 ${i === 0 ? 'bg-[#0E1420] font-semibold text-white' : 'text-[#4A5263]'}`}>
              <span>{n}</span>
              {i === 0 && <span className="rounded-full bg-white/15 px-1.5 text-[10px]">3</span>}
            </div>
          ))}
        </nav>
        <div className="mt-auto px-2 text-[10.5px] leading-relaxed text-[#6B7380]">Backed up daily<br />Export any time</div>
      </aside>}

      {/* Main */}
      <div className={`flex-1 ${compact ? 'px-5 py-5' : 'px-7 py-6'}`}>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7380]">Owner view · This week</p>
            <h4 className={`mt-1.5 font-display font-semibold tracking-[-0.02em] ${compact ? 'text-[22px]' : 'text-[26px]'}`}>3 things need your attention</h4>
          </div>
          <div className={`flex gap-2 text-[11.5px] ${compact ? 'hidden' : ''}`}>
            <span className="rounded-full border border-[#E7EDF4] bg-white px-3 py-1.5 text-[#4A5263]">This week</span>
            <span className="rounded-full bg-[#0E1420] px-3 py-1.5 font-medium text-white">Export</span>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-[14px] border border-[#E7EDF4] bg-white">
          {issues.map((it, i) => (
            <div key={it.title} className={`grid grid-cols-[86px_1fr_auto] items-center gap-4 px-5 py-3.5 ${i ? 'border-t border-[#EEF2F7]' : ''}`}>
              <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold">
                <span className="h-2 w-2 rounded-full bg-[#E5484D]" />{it.area}
              </span>
              <div>
                <p className="text-[13px] font-semibold">{it.title}</p>
                <p className="mt-0.5 text-[11.5px] text-[#6B7380]">{it.where}</p>
              </div>
              <div className="text-right">
                <p className="text-[15px] font-semibold">{it.figure}</p>
                <p className="text-[10.5px] text-[#6B7380]">{it.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-4 grid gap-4 ${compact ? 'grid-cols-2' : 'grid-cols-[0.85fr_0.95fr_1.6fr]'}`}>
          <Card title="Hours" aside="981 h">
            <div className="mt-4 flex h-[78px] items-end gap-2">
              {hours.map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                  <div className={`w-full rounded-[3px] ${i === 2 ? 'jewel' : 'bg-[#DCE4EE]'}`} style={{ height: `${Math.max(3, (h / max) * 64)}px` }} />
                  <span className="text-[9.5px] text-[#6B7380]">{days[i]}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[10.5px] text-[#6B7380]">11.5 h with no project</p>
          </Card>

          <Card title="Fuel vs meter" aside="Litres">
            <div className="mt-4 space-y-3 text-[11.5px]">
              {[['Drawn', 3412, '100%', '#0E1420'], ['Meter explains', 3366, '98.6%', '#9AA6B6']].map(([n, v, w, c]) => (
                <div key={n}>
                  <div className="flex justify-between"><span className="text-[#4A5263]">{n}</span><span className="font-semibold">{v.toLocaleString('en-ZA').replace(',', ' ')}</span></div>
                  <div className="mt-1 h-1.5 rounded-full bg-[#EEF2F7]"><div className="h-full rounded-full" style={{ width: w, background: c }} /></div>
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-[#EEF2F7] pt-2.5">
                <span className="font-semibold text-[#E5484D]">Gap</span><span className="font-semibold text-[#E5484D]">46 L</span>
              </div>
            </div>
          </Card>

          <Card title="Orders vs invoices" className={compact ? 'col-span-2' : ''}>
            <table className="mt-3 w-full text-[11px]">
              <thead>
                <tr className="text-left text-[9.5px] uppercase tracking-[0.06em] text-[#6B7380]">
                  <th className="pb-1.5 font-semibold">Item</th>
                  <th className="pb-1.5 text-right font-semibold">Ordered</th>
                  <th className="pb-1.5 text-right font-semibold">Delivered</th>
                  <th className="pb-1.5 text-right font-semibold">Invoiced</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(([n, o, d, inv, bad]) => (
                  <tr key={n} className="border-t border-[#EEF2F7]">
                    <td className="whitespace-nowrap py-2 pr-2">{n}</td>
                    <td className="whitespace-nowrap py-2 text-right">{o}</td>
                    <td className="whitespace-nowrap py-2 text-right">{d}</td>
                    <td className={`whitespace-nowrap py-2 text-right font-semibold ${bad ? 'text-[#E5484D]' : ''}`}>{inv}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function SiteBookDashboard({ caption = true, className = '', brand = 'SITEBOOK' }) {
  return (
    <figure className={className}>
      <div className="rounded-[22px] bg-white/[0.04] p-1.5 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.85),0_0_0_1px_rgba(231,237,244,0.10)]">
        <div className="hidden sm:block">
          <Scaled width={1000} height={580} max={1.25}><Board brand={brand} /></Scaled>
        </div>
        <div className="sm:hidden">
          <Scaled width={520} height={760}><Board compact brand={brand} /></Scaled>
        </div>
      </div>
      {caption && <figcaption className="mt-4 text-[11px] tracking-[0.04em] text-muted">Owner view. Illustration, not real data.</figcaption>}
    </figure>
  );
}
