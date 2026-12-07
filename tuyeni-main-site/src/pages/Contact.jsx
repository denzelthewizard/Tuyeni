import usePageTitle from '../components/usePageTitle.js';
import Icon from '../components/Icons.jsx';
import HeroBackdrop from '../components/HeroBackdrop.jsx';
import Photo, { Credit } from '../components/Photo.jsx';

const rows = [
  ['General Inquiries', 'info@tuyeni.com', 'mailto:info@tuyeni.com'],
  ['Operations systems (SiteBook)', 'info@tuyeni.com', 'mailto:info@tuyeni.com?subject=SiteBook%20enquiry'],
  ['Driver Support', 'drivers@tuyeni.com', 'mailto:drivers@tuyeni.com'],
];

export default function Contact() {
  usePageTitle('Contact');
  return (
    <main className="pt-[72px]">
      <section className="relative overflow-hidden">
        <HeroBackdrop intensity="soft" />
        <div className="wrap relative z-10 grid gap-12 pb-16 pt-16 sm:pt-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label flex items-center gap-3"><span className="jewel h-px w-8" />Contact<span className="text-white/25">/</span>Windhoek</p>
            <h1 className="display mt-8 text-[56px] text-white sm:text-[104px] lg:text-[120px]">Get in Touch</h1>
            <p className="lede mt-10 max-w-xl">We're here to help. Contact our local Namibian team for any support or inquiries.</p>
          </div>
          <figure className="lg:col-span-4 lg:col-start-9">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] border border-line shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] lg:aspect-[4/5]"><Photo photo="aerial" strength={0.05} position="40% 50%" /></div>
            <figcaption className="mt-3 flex justify-between text-[11px] text-muted"><span>Windhoek, Namibia</span><Credit photo="aerial" /></figcaption>
          </figure>
        </div>
      </section>
      <section className="wrap pb-28">
        <div className="border-t border-line">
          {rows.map(([l, v, href]) => (
            <a key={l} href={href} className="group grid items-baseline gap-2 border-b border-line py-8 sm:grid-cols-12">
              <span className="label sm:col-span-4">{l}</span>
              <span className="font-display text-[26px] font-medium tracking-[-0.02em] text-white sm:col-span-7 sm:text-[36px]">{v}</span>
              <Icon name="arrow" className="hidden h-5 w-5 justify-self-end text-muted transition-colors group-hover:text-white sm:block" />
            </a>
          ))}
          <div className="grid items-baseline gap-2 border-b border-line py-8 sm:grid-cols-12">
            <span className="label sm:col-span-4">Address</span>
            <div className="sm:col-span-8">
              <div>
              <p className="font-display text-[22px] font-medium tracking-[-0.01em] text-white sm:text-[28px]">116 Andimba Toivo Ya Toivo Street, Windhoek, Namibia</p>
              <a className="mt-4 inline-block text-[13px] text-mist underline decoration-white/20 underline-offset-4 hover:text-white" href="https://www.google.com/maps/search/?api=1&query=116+Andimba+Toivo+Ya+Toivo+Street+Windhoek+Namibia" target="_blank" rel="noreferrer">Open in Google Maps</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
