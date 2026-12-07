import Icon from '../components/Icons.jsx';
import usePageTitle from '../components/usePageTitle.js';
import HeroBackdrop from '../components/HeroBackdrop.jsx';
import Reveal from '../components/Reveal.jsx';
import ClosingBand from '../components/ClosingBand.jsx';
import SiteBookDashboard from '../mocks/SiteBookDashboard.jsx';
import Photo, { Credit } from '../components/Photo.jsx';
import useParallax from '../components/useParallax.js';

const MAIL = 'mailto:info@tuyeni.com?subject=SiteBook%20enquiry';

const problems = [
  ['Fuel that doesn’t add up', 'More fuel drawn than the hours, the kilometres and the tank can explain.'],
  ['Orders that don’t match', 'Something ordered, something delivered, and a different amount invoiced.'],
  ['Hours that don’t line up', 'Time on the clock that doesn’t line up with a project, or with pay.'],
  ['Spend with no receipt', 'Money gone out with no photo of the receipt behind it.'],
];
const pillars = [
  ['Recorded as it happens', 'Clock-in at the gate, photo of the receipt, fuel as it is drawn. The record is made on the day, not rebuilt afterwards.'],
  ['Checked against itself', 'Fuel against meters and tank. Orders against deliveries and invoices. Hours against pay. When two records disagree, you find out.'],
  ['Problems first', 'The owner view opens on what needs your attention, not on a wall of figures.'],
];
const caps = [
  ['Logins, roles and an audit trail', 'Everyone has their own login and a role. Changes leave a trail of who did what.'],
  ['Projects', 'Each job is its own project, so hours, spend and orders land where they belong.'],
  ['Clock-in that works at the gate', 'Workers clock in at the gate, even when there is no signal.'],
  ['Hours and pay', 'Recorded hours flow into pay, so the two are always talking about the same time.'],
  ['Photo receipts', 'Take a photo of the receipt and keep it with the spend it belongs to.'],
  ['Fuel, checked', 'Fuel is checked against the hour meter, the odometer and the tank.'],
  ['Orders matched', 'Orders are matched to what was delivered and to what was invoiced.'],
  ['Budget and a short cash plan', 'A budget per project and a short cash plan, so you know what is coming and going.'],
  ['Client claims', 'Keep client claims tied to the work that was recorded on the project.'],
  ['Owner view', 'One screen that puts the problems first.'],
  ['Exports', 'Take your records out as files whenever you need them.'],
];
const records = [
  ['You own your data', 'It is yours, and you can export it.'],
  ['Licensed software', 'SiteBook stays Tuyeni’s and is provided to you under a licence.'],
  ['Separate hosting', 'Hosted separately.'],
  ['Daily backups', 'Backed up every day.'],
];

function Head({ label, title, lede }) {
  return (
    <Reveal className="grid gap-6 pb-14 lg:grid-cols-12">
      <p className="label lg:col-span-3 lg:pt-4">{label}</p>
      <div className="lg:col-span-9">
        <h2 className="h2">{title}</h2>
        {lede && <p className="lede mt-6 max-w-2xl">{lede}</p>}
      </div>
    </Reveal>
  );
}

function DashboardStage() {
  const ref = useParallax(0.06);
  return (
    <section className="relative isolate overflow-hidden border-t border-line">
      <Photo photo="aerial" strength={0.12} position="50% 40%" className="[filter:brightness(1.1)]" />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg, #0A0E16 0%, rgba(10,14,22,0.35) 35%, rgba(10,14,22,0.55) 70%, #0E1420 100%)' }} />
      <div className="wrap relative pb-20 pt-10 sm:pb-28 sm:pt-14">
        <div ref={ref} style={{ transform: 'translate3d(0, var(--p, 0px), 0)' }}>
          <Reveal><SiteBookDashboard className="mx-auto max-w-[1120px]" /></Reveal>
        </div>
        <Credit photo="aerial" className="mt-8 block text-right" />
      </div>
    </section>
  );
}

export default function Operations() {
  usePageTitle('Operations systems');
  return (
    <main className="pt-[72px]">
      <section className="relative overflow-hidden">
        <HeroBackdrop intensity="soft" />
        <div className="wrap relative z-10 pb-12 pt-12 sm:pt-20">
          <p className="label flex items-center gap-3"><span className="jewel h-px w-8" />Operations systems<span className="text-white/25">/</span>Project: SiteBook</p>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <h1 className="display text-[40px] text-white sm:text-[64px] lg:col-span-8 lg:text-[68px] xl:text-[76px]">
              See what went wrong, where the money is leaking, <span className="text-white/45">and whether the numbers can be trusted.</span>
            </h1>
            <div className="lg:col-span-4 lg:pb-3">
              <p className="lede">SiteBook is our first project. It records the work as it happens, so the picture you get is the one that actually took place. Construction is where it fits today.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={MAIL} className="btn-solid">Ask about SiteBook <Icon name="arrow" /></a>
                <a href="#what-it-does" className="btn-line">What it does</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DashboardStage />

      <section className="border-t border-line bg-ink py-24 sm:py-32">
        <div className="wrap">
          <Head label="The problems come first" title="What an owner is usually left to chase." lede="SiteBook puts these in front of you, before anything else." />
          <div className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {problems.map(([t, d], i) => (
              <Reveal key={t} delay={i * 70} className="group border-b border-line py-10 transition-colors lg:border-b-0 lg:px-8 lg:first:pl-0 lg:last:pr-0">
                <span className="flex items-center gap-3 font-mono text-[11px] text-white/45">0{i + 1}<span className="h-1.5 w-1.5 rounded-full bg-[#E5484D]/80" /></span>
                <h3 className="mt-10 font-display text-[21px] font-semibold tracking-[-0.015em] text-white">{t}</h3>
                <p className="body mt-3">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <div className="wrap">
          <Head label="Why it holds up" title="Why you can trust the numbers" lede="Because the work is recorded as it happens, and then checked against everything else that was recorded." />
          <div className="grid border-t border-line md:grid-cols-3 md:divide-x md:divide-line">
            {pillars.map(([t, d], i) => (
              <Reveal key={t} delay={i * 80} className="border-b border-line py-12 md:border-b-0 md:px-10 md:first:pl-0 md:last:pr-0">
                <h3 className="font-display text-[26px] font-medium tracking-[-0.02em] text-white">{t}</h3>
                <p className="body mt-5">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="what-it-does" className="scroll-mt-[72px] border-t border-line bg-ink py-24 sm:py-32">
        <div className="wrap">
          <Head label="What SiteBook does" title="In plain language" />
          <dl className="grid gap-x-16 border-t border-line lg:grid-cols-2">
            {caps.map(([t, d]) => (
              <div key={t} className="grid gap-2 border-b border-line py-6 sm:grid-cols-5 sm:gap-6">
                <dt className="text-[15px] font-medium text-white sm:col-span-2">{t}</dt>
                <dd className="body sm:col-span-3">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="label">Your records</p>
            <h2 className="h2 mt-6">Your records stay yours.</h2>
            <p className="lede mt-6">The business that uses SiteBook owns its data and can export it. The software remains Tuyeni's, provided under a licence.</p>
          </Reveal>
          <dl className="border-t border-line lg:col-span-6 lg:col-start-7">
            {records.map(([t, d]) => (
              <div key={t} className="grid gap-2 border-b border-line py-6 sm:grid-cols-2">
                <dt className="text-[15px] font-medium text-white">{t}</dt>
                <dd className="body">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ClosingBand
        label="Project: SiteBook"
        title="Want to see it?"
        text="SiteBook is our first project, made for construction today. Tell us about your sites and we can walk you through it."
      />
    </main>
  );
}
