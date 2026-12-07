import { Link } from 'react-router-dom';
import Icon from './Icons.jsx';
import { LAB_URL } from '../lab.js';
import { EHAILING_URL, ehailingLink } from '../config.js';
import SiteBookDashboard from '../mocks/SiteBookDashboard.jsx';
import { ClassBrowser } from './ride/RideParts.jsx';
import LabEditor from '../mocks/LabEditor.jsx';
import LensImage from './LensImage.jsx';

export const parts = [
  {
    key: 'ops',
    n: '01',
    label: 'Operations systems',
    title: 'Systems for running work on site',
    project: 'SiteBook',
    text: 'SiteBook is our first project. It records the work as it happens: hours, fuel, orders and receipts. The owner view opens on what went wrong, where money is leaking, and whether the numbers can be trusted.',
    to: '/operations',
    cta: 'See SiteBook',
    Visual: () => <SiteBookDashboard caption={false} />,
    note: 'Owner view. Illustration, not real data.',
  },
  {
    key: 'rides',
    n: '02',
    label: 'E-hailing',
    title: 'Ride Namibia on your terms.',
    text: 'Seven ride classes, from Economy to Business. Request a ride, see the fare before you confirm, and pay cash or in the app. E-hailing is operated by Tuyeni.',
    href: EHAILING_URL,
    cta: 'Get a ride',
    also: { label: 'Drive with Tuyeni', href: ehailingLink('/drive') },
    Visual: () => <ClassBrowser compact />,
    note: 'Ride classes as shown on the Tuyeni ride site.',
  },
  {
    key: 'lens',
    id: 'lens',
    n: '03',
    label: 'Tuyeni Lens',
    title: 'Seeing work more clearly.',
    text: 'A live demo that runs in your browser, with your own camera.',
    to: '/lens',
    cta: 'Open the live demo',
    Visual: () => <LensImage />,
  },
  {
    key: 'lab',
    n: '04',
    label: 'Tuyeni Lab',
    title: 'Custom software',
    text: 'When a business needs software made to fit the way it actually works, Tuyeni Lab builds it, from Windhoek.',
    href: LAB_URL,
    cta: 'Visit Tuyeni Lab',
    Visual: () => <LabEditor />,
  },
];

function Cta({ d }) {
  if (d.soon) {
    return (
      <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 px-3.5 py-1.5 text-[12px] font-medium tracking-[0.04em] text-white/80">
        <span className="jewel h-1.5 w-1.5 rounded-full" />Coming soon
      </span>
    );
  }
  const cls = 'group/cta inline-flex items-center gap-3 text-[14px] font-medium text-white';
  const inner = (
    <>
      <span className="border-b border-white/30 pb-1 transition-colors group-hover/cta:border-white">{d.cta}</span>
      <Icon name={d.href ? 'external' : 'arrow'} className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
    </>
  );
  const primary = d.href
    ? <a href={d.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
    : <Link to={d.to} className={cls}>{inner}</Link>;
  if (!d.also) return primary;
  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
      {primary}
      <a href={d.also.href} target="_blank" rel="noopener noreferrer" className={cls}>
        <span className="border-b border-white/30 pb-1 transition-colors group-hover/cta:border-white">{d.also.label}</span>
        <Icon name="external" className="h-4 w-4" />
      </a>
    </div>
  );
}

/** Four equal panels. On desktop they stack as you scroll (sticky); in a static view they simply sit in order,
 *  each beside its own visual. Nothing here depends on scroll to be visible. */
export default function Parts() {
  return (
    <div className="space-y-5 pb-12 sm:space-y-6 sm:pb-16">
      {parts.map((d, i) => (
        <article
          key={d.key}
          id={d.id}
          className="scroll-mt-[92px] relative overflow-hidden rounded-[22px] border border-line bg-[#0D1320] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] lg:sticky lg:top-[var(--st)]"
          style={{ '--st': `${92 + i * 18}px` }}
        >
          <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 80% at 80% 50%, rgba(26,95,232,0.16), transparent 70%)' }} />
          <div className="jewel absolute inset-x-0 top-0 h-px opacity-70" />
          <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:min-h-[600px] lg:grid-cols-12 lg:gap-12 lg:p-12">
            <div className="lg:col-span-4">
              <p className="label flex items-center gap-3">
                <span className="font-mono text-[11px] text-white/70">{d.n}</span><span className="jewel h-px w-10" />{d.label}
              </p>
              <h3 className="display mt-7 text-[34px] text-white sm:text-[42px] xl:text-[48px]">{d.title}</h3>
              {d.project && <p className="mt-3 text-[13px] tracking-[0.06em] text-mist">Project: {d.project}</p>}
              <p className="body mt-5 max-w-[28rem] text-[15.5px]">{d.text}</p>
              <div className="mt-8"><Cta d={d} /></div>
            </div>
            <div className="lg:col-span-8">
              <div className="mx-auto w-full"><d.Visual /></div>
              {d.note && <p className="mt-4 text-center text-[11px] tracking-[0.04em] text-muted">{d.note}</p>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
