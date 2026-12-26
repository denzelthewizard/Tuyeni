import { Link } from 'react-router-dom';
import usePageTitle from '../components/usePageTitle.js';
import PageHead from '../components/PageHead.jsx';
import { RideNav, RideLink, ClassPicker, TownMap, FaqList, FaqMore, StoreBadges } from '../components/RidePieces.jsx';
import { STEPS, WHY, DRIVER_PERKS } from '../data/ride.js';
import driver from '../assets/ride/driver.webp';

export default function Rides() {
  usePageTitle('E-hailing');
  return (
    <main id="main">
      <RideNav />
      <PageHead title="Ride Namibia on your terms." lede="Request a ride, see the fare before you confirm, and track your driver in real time. Pay cash at the end, or in the app.">
        <RideLink className="btn">Get a ride</RideLink>
        <RideLink path="/drive">Drive with Tuyeni</RideLink>
      </PageHead>

      <section id="rides" className="wrap pb-20 sm:pb-28 lg:pb-36"><ClassPicker calculator /></section>

      <section id="how" className="on-blue brand-field text-white">
        <div className="section wrap">
          <h2 className="t2 !text-white">Three taps. You’re moving.</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.n}><span className="title tnum block text-[56px] !text-white">{i + 1}</span><h3 className="t3 mt-4 !text-white">{s.title}</h3><p className="mt-3 max-w-[40ch] text-white">{s.body}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section id="cities" className="section wrap">
        <h2 className="t2">Eight towns. One network.</h2>
        <p className="lede mt-6">The coast, the capital, the north and the south.</p>
        <div className="mt-12"><TownMap /></div>
      </section>

      <section id="safety" className="bg-wash">
        <div className="section wrap">
          <h2 className="t2 max-w-[18ch]">Built for how Namibia actually rides</h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w) => <div key={w.title}><h3 className="t3">{w.title}</h3><p className="mt-3">{w.body}</p></div>)}
          </div>
        </div>
      </section>

      <section id="drive" className="section wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <img src={driver} alt="A Tuyeni driver standing beside a sedan at dusk" width="900" height="1200" loading="lazy" className="aspect-[4/5] w-full rounded-[6px] object-cover object-top" />
        <div>
          <h2 className="t2">Drive with Tuyeni</h2>
          <p className="lede mt-5">Choose your hours. Pick your town.</p>
          <div className="rows mt-8">
            {DRIVER_PERKS.map((p) => <div key={p.title}><h3 className="text-[20px] font-semibold text-navy">{p.title}</h3><p className="mt-1">{p.body}</p></div>)}
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"><Link to="/drive-with-us" className="btn">Apply to drive</Link><RideLink path="/drive">More on the ride site</RideLink></div>
        </div>
      </section>

      <section id="download" className="bg-sky text-navy">
        <div className="wrap flex flex-col gap-10 py-16 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
          <div><h2 className="t1">Let’s go.</h2><p className="mt-5 max-w-[48ch] text-[18px]">Download Tuyeni for the most accurate pickup, live navigation, trip sharing, and exclusive ride options. Available for iOS and Android. E-hailing is operated by Tuyeni.</p></div>
          <StoreBadges />
        </div>
      </section>

      <section id="faq" className="section wrap grid gap-12 lg:grid-cols-[1fr_1.7fr]">
        <h2 className="t2">Questions, answered</h2>
        <div><FaqList /><FaqMore /></div>
      </section>
    </main>
  );
}
