import { Link } from 'react-router-dom';
import Icon from '../components/Icons.jsx';
import usePageTitle from '../components/usePageTitle.js';
import { LAB_URL } from '../lab.js';
import HeroBackdrop from '../components/HeroBackdrop.jsx';
import Reveal from '../components/Reveal.jsx';
import ClosingBand from '../components/ClosingBand.jsx';
import Photo, { Credit } from '../components/Photo.jsx';

const commit = [
  ['Safety Above All', 'From rigorous driver screening and vehicle inspections to in-app safety features like trip sharing, your peace of mind is our top priority. Every journey with Tuyeni is a journey you can trust.'],
  ['Empowering Local Drivers', 'We believe in building our community from within. By providing flexible opportunities and reliable earnings, we empower local Namibian drivers to succeed and thrive. When our drivers succeed, our communities succeed.'],
  ['Reliability & Innovation', 'Leveraging modern technology, we are dedicated to providing a seamless, on-time, and hassle-free experience. From transparent pricing to 24/7 support, we are constantly innovating to serve you better.'],
];

export default function About() {
  usePageTitle('About');
  return (
    <main className="pt-[72px]">
      <section className="relative overflow-hidden">
        <HeroBackdrop intensity="soft" />
        <div className="wrap relative z-10 pb-24 pt-20 sm:pt-28">
          <p className="label">About Tuyeni</p>
          <h1 className="display mt-6 text-[48px] text-white sm:text-[88px] lg:text-[112px]">Born in Namibia,<br /><span className="text-white/50">for Namibia.</span></h1>
          <p className="mt-12 max-w-2xl font-display text-[24px] font-medium leading-[1.2] tracking-[-0.02em] text-white sm:text-[30px]">
            Tuyeni is Oshiwambo for “let’s go”, said to a group: an invitation for all of us to move together.
          </p>
          <p className="lede mt-8 max-w-2xl">
            Tuyeni is a Namibian company, based in Windhoek. We build and run practical services and tools for Namibia, across more than one field. Each area has its own focus and its own place; together they are one company.
          </p>
        </div>
      </section>

      <section className="relative isolate overflow-hidden border-t border-line">
        <Photo photo="road" strength={0.1} position="50% 55%" className="[filter:brightness(1.2)]" />
        <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg, #0A0E16 0%, rgba(10,14,22,0.2) 30%, rgba(10,14,22,0.3) 70%, #0E1420 100%)' }} />
        <div className="wrap relative flex min-h-[56vh] flex-col justify-end pb-10">
          <Reveal><p className="max-w-3xl font-display text-[30px] font-medium leading-[1.15] tracking-[-0.02em] text-white sm:text-[48px]">Four parts, one company: operations systems, e-hailing, Tuyeni Lens, and custom software.</p></Reveal>
          <Credit photo="road" className="mt-10 self-end" />
        </div>
      </section>

      <section className="border-t border-line bg-ink py-24 sm:py-32">
        <Reveal className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label"><span className="text-white/70">01</span><span className="mx-3 text-line-strong">—</span>Operations systems</p>
            <h2 className="h2 mt-6">Systems for running work on site</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="text-[19px] leading-[1.65] text-white">
              An owner should be able to see what went wrong, where money is leaking, and whether the numbers can be trusted. SiteBook is our first project, made for construction.
            </p>
            <Link to="/operations" className="mt-10 inline-flex items-center gap-3 text-[14px] text-white"><span className="border-b border-white/30 pb-1">See SiteBook</span><Icon name="arrow" /></Link>
          </div>
        </Reveal>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <Reveal className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label"><span className="text-white/70">02</span><span className="mx-3 text-line-strong">—</span>E-hailing</p>
            <h2 className="h2 mt-6">Moving people</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="text-[19px] leading-[1.65] text-white">
              Our mission is to provide Namibia with a world-class, homegrown transportation solution that is safe, reliable, and accessible for all. We are committed to empowering our local communities and reimagining the journey for the modern world.
            </p>
            <p className="label mt-16">Our Commitment</p>
            <div className="mt-6 border-t border-line">
              {commit.map(([t, d]) => (
                <div key={t} className="grid gap-3 border-b border-line py-8 sm:grid-cols-3">
                  <h3 className="text-[15px] font-medium text-white">{t}</h3>
                  <p className="body sm:col-span-2">{d}</p>
                </div>
              ))}
            </div>
            <Link to="/rides" className="mt-10 inline-flex items-center gap-3 text-[14px] text-white"><span className="border-b border-white/30 pb-1">See E-hailing</span><Icon name="arrow" /></Link>
          </div>
        </Reveal>
      </section>

      <section className="border-t border-line bg-ink py-24 sm:py-32">
        <Reveal className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label"><span className="text-white/70">03</span><span className="mx-3 text-line-strong">—</span>Tuyeni Lens</p>
            <h2 className="h2 mt-6">Seeing work more clearly.</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="text-[19px] leading-[1.65] text-white">A live demo that runs in your browser, with your own camera.</p>
            <Link to="/lens" className="mt-10 inline-flex items-center gap-3 text-[14px] text-white"><span className="border-b border-white/30 pb-1">Open the live demo</span><Icon name="arrow" /></Link>
          </div>
        </Reveal>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <Reveal className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label"><span className="text-white/70">04</span><span className="mx-3 text-line-strong">—</span>Tuyeni Lab</p>
            <h2 className="h2 mt-6">Custom software</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="text-[19px] leading-[1.65] text-white">
              When a business needs software made to fit the way it actually works, Tuyeni Lab builds it, from Windhoek.
            </p>
            <a href={LAB_URL} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-3 text-[14px] text-white">
              <span className="border-b border-white/30 pb-1">Visit Tuyeni Lab</span><Icon name="external" />
            </a>
          </div>
        </Reveal>
      </section>

      <ClosingBand />
    </main>
  );
}
