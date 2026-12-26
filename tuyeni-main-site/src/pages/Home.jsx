import { Link } from 'react-router-dom';
import Icon from '../components/Icons.jsx';
import usePageTitle from '../components/usePageTitle.js';
import { EHAILING_URL } from '../config.js';
import ClosingBand from '../components/ClosingBand.jsx';
import Photo from '../components/Photo.jsx';
import LensCompare, { LensPicture } from '../components/LensCompare.jsx';
import FuelCheck from '../components/FuelCheck.jsx';
import { ClassPicker, RideLink } from '../components/RidePieces.jsx';
import bakkie from '../assets/ride/ride-4x4.webp';

const Pic = ({ className = '', children }) => <div className={`door-pic absolute inset-0 ${className}`}>{children}</div>;
const Shade = () => <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent max-[899px]:bg-gradient-to-r max-[899px]:from-navy max-[899px]:via-navy/70" />;

const doors = [
  {
    name: 'Operations', line: 'See what went wrong', to: '/operations', bg: 'bg-royal text-white',
    pic: (
      <Pic>
        <div className="door-mini space-y-1.5 text-[15px] leading-snug">
          {[['Fuel', '46 L over the meter'], ['Orders', 'N$3 180 over-invoiced'], ['Hours', '11.5 h with no project']].map(([a, b], i) => (
            <div key={a} className={`rounded-[4px] bg-white px-3.5 py-2 text-navy ${i === 2 ? 'door-extra' : ''}`}><span className="flex items-center gap-2 font-semibold"><span className="h-2 w-2 rounded-full bg-ember" />{a}</span><span className="block text-slate">{b}</span></div>
          ))}
        </div>
      </Pic>
    ),
  },
  {
    name: 'E-hailing', line: 'Ride Namibia on your terms', href: EHAILING_URL, bg: 'bg-navy text-white',
    pic: <Pic><img src={bakkie} alt="" width="1100" height="619" className="absolute inset-0 h-full w-full object-cover object-[72%_50%]" /><Shade /></Pic>,
  },
  {
    name: 'Tuyeni Lens', line: 'See work more clearly', to: '/lens', bg: 'bg-navy text-white',
    pic: <Pic><LensPicture small className="absolute inset-0 [&_img]:object-[88%_50%]" /><Shade /></Pic>,
  },
  {
    name: 'AI training', line: 'On the work you already do', to: '/ai-training', bg: 'bg-sky text-navy',
    pic: (
      <Pic>
        <div className="door-mini text-[15px] leading-snug">
          <p className="rounded-[4px] bg-navy px-3.5 py-2.5 text-white">Prepare the weekly sales file</p>
          <p className="ml-6 mt-1.5 rounded-[4px] bg-white px-3.5 py-2.5">Done. Two branches changed. <strong className="font-semibold">Please check them.</strong></p>
        </div>
      </Pic>
    ),
  },
  {
    name: 'Tuyeni Lab', line: 'Software made to fit you', to: '/lab', bg: 'bg-navy text-white',
    pic: (
      <Pic>
        <svg viewBox="0 0 270 170" aria-hidden="true" fill="none" stroke="#3DD4F5" strokeWidth="2" className="door-mini">
          <rect x="2" y="2" width="266" height="166" rx="6" /><path d="M2 30H268M80 30V168" />
          <path d="M18 52H62M18 72H56M18 92H62M18 112H48" strokeOpacity=".6" />
          <path d="M100 144V112M124 144V88M148 144V100M172 144V70M196 144V82M220 144V54" strokeWidth="12" stroke="#1A5FE8" />
          <path d="M98 52H170" strokeOpacity=".6" />
        </svg>
      </Pic>
    ),
  },
];

function Door({ d, i }) {
  const inner = (
    <div className="door-in">
      {d.pic}
      <div className="door-text">
        <span className="flex items-center gap-2 text-[21px] font-bold leading-tight tracking-[-0.02em] xl:text-[24px]">{d.name}{d.href && <Icon name="external" className="h-5 w-5 flex-none" />}</span>
        <span className="mt-1 block text-[15px] leading-snug opacity-90 xl:text-[16px]">{d.line}</span>
      </div>
    </div>
  );
  const p = { className: `door ${d.bg}`, style: { '--i': i } };
  return d.href
    ? <a href={d.href} target="_blank" rel="noopener noreferrer" {...p}>{inner}</a>
    : <Link to={d.to} {...p}>{inner}</Link>;
}

const principles = [
  ['Built in Namibia', 'We work from Windhoek, for the conditions people and businesses here actually face.'],
  ['You own your records', 'Where we keep records for you, those records are yours, and you can take them with you.'],
  ['Practical over flashy', 'We build and run things that have to work on an ordinary day, not just in a demonstration.'],
];

export default function Home() {
  usePageTitle('');
  return (
    <main id="main">
      <section className="flex flex-col overflow-hidden lg:min-h-[calc(100svh-72px)]">
        <div className="wrap w-full pb-9 pt-10 sm:pt-14 lg:pb-12">
          <h1 className="title text-[clamp(50px,9vw,132px)] leading-[0.92]">Let’s go, together.</h1>
          <p className="lede mt-6 !max-w-[60ch] lg:mt-8">Tuyeni is a Windhoek company. We build systems that show owners what is really happening, run e-hailing, teach teams to use AI, and make software that fits.</p>
        </div>
        <nav aria-label="What we do" className="flex flex-1 max-[899px]:px-5 max-[899px]:pb-5 sm:max-[899px]:px-8 min-[900px]:min-h-[340px]">
          <div className="doors">{doors.map((d, i) => <Door key={d.name} d={d} i={i} />)}</div>
        </nav>
      </section>

      <section className="section wrap">
        <h2 className="t2 max-w-[17ch]">Does the fuel match the hours?</h2>
        <p className="lede mt-6">That is the kind of question our operations systems answer every day, without anyone asking. Move the sliders and see what the owner would see.</p>
        <div className="mt-10 sm:mt-14"><FuelCheck /></div>
        <p className="copy mt-8">The same goes for orders against invoices, and hours against pay. <Link to="/operations" className="link">See operations systems</Link></p>
      </section>

      <section id="lens" className="bg-wash">
        <div className="section wrap">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 className="t2">Seeing work more clearly.</h2>
            <p className="lede">Most camera AI draws boxes. Tuyeni Lens says what is happening: who is there, what they are doing and for how long.</p>
          </div>
          <div className="mt-10 sm:mt-14"><LensCompare /></div>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4"><Link to="/lens" className="btn">Try it with your camera</Link><Link to="/lens#forecourt" className="link">See it on a forecourt</Link></div>
        </div>
      </section>

      <section className="section wrap">
        <div className="mb-10 grid gap-6 sm:mb-12 lg:grid-cols-2 lg:items-end">
          <h2 className="t2">Ride Namibia on your terms.</h2>
          <p className="lede">Seven ride classes, from Economy to Business. See the fare before you confirm, and pay cash or in the app. E-hailing is operated by Tuyeni.</p>
        </div>
        <ClassPicker />
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <RideLink className="btn">Get a ride</RideLink>
          <RideLink path="/drive">Drive with Tuyeni</RideLink>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <div className="bg-sky px-5 py-16 text-navy sm:px-8 sm:py-24 lg:px-16 xl:pl-[max(2.5rem,calc((100vw-1240px)/2))]">
          <h2 className="t2 !text-[clamp(32px,3.4vw,48px)]">Teach your team to work with AI.</h2>
          <p className="mt-6 max-w-[44ch] text-[18px]">Hands-on training for Namibian businesses, using the reports, files and messages your people already deal with. The first session is free.</p>
          <Link to="/ai-training" className="btn btn-line mt-8">See the training</Link>
        </div>
        <div className="on-blue bg-navy px-5 py-16 text-white/85 sm:px-8 sm:py-24 lg:px-16">
          <h2 className="t2 !text-[clamp(32px,3.4vw,48px)] !text-white">Need software nobody sells?</h2>
          <p className="mt-6 max-w-[44ch] text-[18px]">When a business needs software made to fit the way it actually works, Tuyeni Lab builds it, starting with a working demo.</p>
          <Link to="/lab" className="btn btn-white mt-8">See the lab</Link>
        </div>
      </section>

      <section className="on-blue relative overflow-hidden bg-navy text-white">
        <Photo photo="road" position="50% 40%" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/10" />
        <div className="wrap relative flex min-h-[92svh] flex-col justify-between gap-24 py-20 sm:py-24">
          <h2 className="t1 !text-white">From Windhoek,<br />for Namibia.</h2>
          <div className="grid gap-10 sm:grid-cols-3">
            {principles.map(([t, d]) => (
              <div key={t}><h3 className="t3 !text-white">{t}</h3><p className="mt-3 max-w-[36ch] text-white/90">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand />
    </main>
  );
}
