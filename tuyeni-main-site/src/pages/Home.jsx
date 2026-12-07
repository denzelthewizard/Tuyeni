import { Link } from 'react-router-dom';
import Icon from '../components/Icons.jsx';
import usePageTitle from '../components/usePageTitle.js';
import { LAB_URL } from '../lab.js';
import { EHAILING_URL } from '../config.js';
import Reveal from '../components/Reveal.jsx';
import ClosingBand from '../components/ClosingBand.jsx';
import Photo, { Credit } from '../components/Photo.jsx';
import Parts from '../components/Parts.jsx';

const doors = [
  { n: '01', name: 'Operations systems', line: 'Systems for running work on site, starting with SiteBook', to: '/operations' },
  { n: '02', name: 'E-hailing', line: 'Operated by Tuyeni', href: EHAILING_URL },
  { n: '03', name: 'Tuyeni Lens', line: 'Live demo', to: '/lens' },
  { n: '04', name: 'Tuyeni Lab', line: 'Custom software', href: LAB_URL },
];

const principles = [
  ['Built in Namibia', 'We work from Windhoek, for the conditions people and businesses here actually face.'],
  ['You own your records', 'Where we keep records for you, those records are yours, and you can take them with you.'],
  ['Practical over flashy', 'We build and run things that have to work on an ordinary day, not just in a demonstration.'],
];

function Door({ d }) {
  const cls = 'group relative flex items-center gap-3 border-t border-white/15 py-4 transition-colors duration-300 hover:bg-white/[0.03] sm:gap-4 sm:py-5 xl:px-5 xl:first:pl-0';
  const mark = (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 group-hover:border-transparent group-hover:bg-white group-hover:text-ink">
      <Icon name={d.href ? 'external' : d.soon ? 'arrow' : 'arrow'} className={`h-4 w-4 ${d.soon ? 'rotate-90' : ''}`} />
    </span>
  );
  const also = d.also && (
    <a
      href={d.also.href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative z-10 mt-2 inline-flex items-center gap-1.5 text-[12.5px] text-white/70 transition-colors hover:text-white"
    >
      {d.also.label}<Icon name="external" className="h-3 w-3" />
    </a>
  );
  if (d.href) {
    return (
      <a href={d.href} target="_blank" rel="noopener noreferrer" className={cls}>
        <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 jewel" />
        <span className="font-mono text-[11px] text-white/45">{d.n}</span>
        <span className="min-w-0 flex-1">
          <span className="block whitespace-nowrap font-display text-[18px] font-semibold tracking-[-0.02em] text-white sm:text-[19px] xl:text-[20px]">{d.name}</span>
          <span className="mt-0.5 block text-[13px] leading-snug text-mist sm:mt-1 sm:text-[14px]">{d.line}</span>
        </span>
        {mark}
      </a>
    );
  }
  return (
    <div className={cls}>
      <Link to={d.to} className="absolute inset-0" aria-label={d.name} />
      <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 jewel" />
      <span className="pointer-events-none relative font-mono text-[11px] text-white/45">{d.n}</span>
      <span className="relative min-w-0 flex-1">
        <span className="pointer-events-none block whitespace-nowrap font-display text-[18px] font-semibold tracking-[-0.02em] text-white sm:text-[19px] xl:text-[20px]">{d.name}</span>
        <span className="pointer-events-none mt-0.5 block text-[13px] leading-snug text-mist sm:mt-1 sm:text-[14px]">{d.line}</span>
        {also}
      </span>
      <span className="pointer-events-none relative">{mark}</span>
    </div>
  );
}

export default function Home() {
  usePageTitle('');
  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-canvas">
        <Photo photo="dusk" eager strength={0.06} position="60% 50%" className="[filter:brightness(1.12)_contrast(1.05)]" />
        <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(10,14,22,0.92) 0%, rgba(10,14,22,0.72) 38%, rgba(10,14,22,0.1) 72%, rgba(10,14,22,0) 100%)' }} />
        <div className="pointer-events-none absolute inset-0 bg-canvas/25 sm:hidden" />
        <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(10,14,22,0.45) 0%, rgba(10,14,22,0) 16%, rgba(10,14,22,0) 40%, rgba(10,14,22,0.55) 70%, rgba(10,14,22,0.92) 90%, #0A0E16 100%)' }} />

        <div className="wrap relative z-10 flex flex-1 flex-col pt-[72px]">
          <div className="flex flex-1 flex-col justify-center py-8 sm:py-14">
            <p className="label hero-in flex items-center gap-3 !text-white/60" style={{ '--d': '0ms' }}>
              <span className="jewel h-px w-8" />Tuyeni<span className="text-white/25">/</span>Windhoek, Namibia
            </p>
            <h1 className="display hero-in mt-7 text-[56px] text-white sm:mt-9 sm:text-[96px] lg:text-[120px] 2xl:text-[140px]" style={{ '--d': '80ms', lineHeight: 0.98 }}>
              Let’s go,<br />together.
            </h1>
            <p className="hero-in mt-7 flex max-w-xl flex-wrap items-baseline gap-x-3 gap-y-1 text-[14px] leading-[1.5] text-white/70 sm:mt-9 sm:text-[15px]" style={{ '--d': '140ms' }}>
              <span className="font-display text-[16px] font-semibold text-white sm:text-[17px]">Tuyeni</span>
              <span className="hidden text-white/30 sm:inline">/</span>
              <span>Oshiwambo for “let’s go”, said to a group.</span>
            </p>
            <p className="hero-in mt-6 max-w-[32rem] text-[16.5px] [text-shadow:0_1px_18px_rgba(10,14,22,0.9)] leading-[1.65] text-white/80 sm:mt-8 sm:text-[19px]" style={{ '--d': '200ms' }}>
              A Windhoek company. We build operations systems for work on site, starting with SiteBook, run e-hailing across town, are building Tuyeni Lens, and make custom software through Tuyeni Lab.
            </p>
          </div>

          <nav aria-label="Tuyeni at a glance" className="hero-in grid pb-6 sm:pb-10 sm:grid-cols-2 sm:gap-x-8 xl:grid-cols-4 xl:gap-x-0" style={{ '--d': '240ms' }}>
            {doors.map((d) => <Door key={d.n} d={d} />)}
          </nav>
        </div>
        <Credit photo="dusk" className="absolute bottom-2 right-4 z-10 hidden sm:block" />
      </section>

      {/* The name */}
      <section id="the-name" className="relative scroll-mt-[72px] border-t border-line">
        <div className="wrap py-20 sm:py-28">
          <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="label flex items-center gap-3"><span className="jewel h-px w-8" />The name</p>
              <h2 className="display mt-8 text-[64px] text-white sm:text-[96px] lg:text-[112px]">Tuyeni</h2>
              <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[14px] text-mist">
                <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-white/50">Oshiwambo</span>
                <span className="text-white/25">/</span>
                <span className="italic">phrase</span>
              </p>
              <p className="font-display mt-8 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-white sm:text-[34px]">
                “Let’s go.” Said to a group.
              </p>
            </div>
            <div className="lg:col-span-7">
              <dl className="border-t border-line">
                {[
                  ['tu', 'we, us', 'An invitation that includes the speaker. Whoever says it is coming too.'],
                  ['ye', 'go', 'The verb: to go.'],
                  ['-eni', 'to a group', 'The ending used when speaking to more than two people. So it is said to a group, not to one person.'],
                ].map(([k, g, d]) => (
                  <div key={k} className="group grid items-baseline gap-3 border-b border-line py-7 transition-colors hover:bg-white/[0.02] sm:grid-cols-[110px_150px_1fr] sm:gap-6 sm:py-8">
                    <dt className="font-mono text-[26px] font-medium tracking-[-0.02em] text-white sm:text-[30px]"><span className="jewel bg-clip-text text-transparent">{k}</span></dt>
                    <dd className="text-[12px] font-semibold uppercase tracking-label text-mist">{g}</dd>
                    <dd className="body">{d}</dd>
                  </div>
                ))}
              </dl>
              <p className="lede mt-10 max-w-xl">
                So Tuyeni is an invitation for all of us to move together. It is how we think about the work: getting people, sites and businesses moving, from Windhoek.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Four parts, stacking panels */}
      <section id="what-we-do" className="relative scroll-mt-[72px] border-t border-line">
        <div className="wrap pt-20 sm:pt-28">
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <p className="label lg:col-span-5 lg:pt-4">What we do</p>
            <h2 className="h2 lg:col-span-7">Four parts of one company, each with its own job.</h2>
          </Reveal>
          <div className="mt-12 sm:mt-16"><Parts /></div>
        </div>
      </section>

      {/* Full-bleed photograph */}
      <section className="relative isolate overflow-hidden border-t border-line">
        <Photo photo="road" strength={0.1} position="50% 60%" className="[filter:brightness(1.25)]" />
        <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg, #0A0E16 0%, rgba(10,14,22,0.15) 26%, rgba(10,14,22,0.2) 55%, rgba(10,14,22,0.95) 100%)' }} />
        <div className="pointer-events-none absolute inset-0 bg-canvas/55 sm:hidden" />
        <div className="wrap relative flex min-h-[72vh] flex-col justify-between pb-14 pt-28 sm:pt-40">
          <Reveal className="grid lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="label !text-white/60">How we work</p>
              <h2 className="display mt-8 text-[48px] text-white sm:text-[80px] lg:text-[104px]">From Windhoek,<br />for Namibia.</h2>
            </div>
          </Reveal>
          <div className="mt-16 grid gap-px border-t border-white/15 sm:grid-cols-3">
            {principles.map(([t, d], i) => (
              <Reveal key={t} delay={i * 90} className="pt-8 sm:pr-10">
                <span className="font-mono text-[11px] text-white/45">0{i + 1}</span>
                <h3 className="mt-5 font-display text-[22px] font-semibold tracking-[-0.015em] text-white">{t}</h3>
                <p className="mt-3 max-w-sm text-[15px] leading-[1.7] text-white/65">{d}</p>
              </Reveal>
            ))}
          </div>
          <Credit photo="road" className="mt-10 self-end" />
        </div>
      </section>

      {/* Company */}
      <section className="border-t border-line">
        <Reveal className="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-12">
          <p className="label lg:col-span-5 lg:pt-3">The company</p>
          <div className="lg:col-span-7">
            <h2 className="h2">One Namibian company, with more than one area of work.</h2>
            <p className="lede mt-8 max-w-2xl">
              Each part has its own focus and its own way to get in touch. Together they are Tuyeni: a company from Windhoek that builds and runs practical things for Namibia.
            </p>
            <Link to="/about" className="group mt-10 inline-flex items-center gap-3 text-[14px] text-white">
              <span className="border-b border-white/30 pb-1 transition-colors group-hover:border-white">About the company</span><Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
        <div className="wrap grid gap-12 border-t border-line py-16 sm:grid-cols-3 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label">Based in</p>
            <p className="mt-4 text-[15px] text-white">Windhoek, Namibia</p>
            <p className="mt-1 text-[14px] text-mist">116 Andimba Toivo Ya Toivo Street</p>
          </div>
          <div className="lg:col-span-3">
            <p className="label">General enquiries</p>
            <a className="mt-4 block text-[15px] text-white hover:text-mist" href="mailto:info@tuyeni.com">info@tuyeni.com</a>
            <Link className="mt-1 inline-block text-[14px] text-mist hover:text-white" to="/contact">Contact</Link>
          </div>
          <div className="lg:col-span-4">
            <p className="label">Operations systems enquiries</p>
            <a className="mt-4 block text-[15px] text-white hover:text-mist" href="mailto:info@tuyeni.com?subject=SiteBook%20enquiry">info@tuyeni.com</a>
            <p className="mt-1 text-[14px] text-mist">Ask about SiteBook, our first project.</p>
          </div>
        </div>
      </section>

      <ClosingBand />
    </main>
  );
}
