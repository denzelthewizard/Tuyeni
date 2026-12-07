import BranchBar from '../components/BranchBar.jsx';
import usePageTitle from '../components/usePageTitle.js';
import {
  RideLink, Kicker, ClassBrowser, ClassList, HowItWorks, TownMap, WhyGrid, DriveBlock, FaqList, StoreBadges, nightImg,
} from '../components/ride/RideParts.jsx';

const Section = ({ id, tone = 'bg', children }) => (
  <section id={id} className={`scroll-mt-20 border-t border-ride-line py-20 sm:py-28 ${tone === 'surface' ? 'bg-ride-surface' : ''}`}>
    <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
  </section>
);

const H2 = ({ children }) => <h2 className="mt-3 max-w-xl text-3xl font-semibold sm:text-4xl">{children}</h2>;

export default function Rides() {
  usePageTitle('E-hailing');
  return (
    <main className="bg-canvas">
      <BranchBar />
      <div className="ride-skin">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <img src={nightImg} alt="" loading="eager" decoding="sync" className="absolute inset-0 h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-b from-ride-bg/70 via-ride-bg/60 to-ride-bg" />
          <div className="absolute inset-0 bg-gradient-to-r from-ride-bg via-ride-bg/60 to-transparent" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Kicker>E-hailing · operated by Tuyeni</Kicker>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.05] sm:text-6xl">
                Ride Namibia<br /><span className="text-ride-accent">on your terms.</span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-ride-muted sm:text-lg">
                Request a ride, see the fare before you confirm, and track your driver in real time. Pay cash at the end, or in the app.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <RideLink className="ride-btn ride-btn-solid">Get a ride</RideLink>
                <RideLink path="/drive" className="ride-btn ride-btn-line">Drive with Tuyeni</RideLink>
              </div>
              <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-ride-line pt-6">
                <div><dt className="text-xs text-ride-faint">Towns</dt><dd className="mt-1 font-rdisplay text-2xl">8</dd></div>
                <div><dt className="text-xs text-ride-faint">Ride classes</dt><dd className="mt-1 font-rdisplay text-2xl">7</dd></div>
                <div><dt className="text-xs text-ride-faint">Support</dt><dd className="mt-1 font-rdisplay text-2xl">24/7</dd></div>
              </dl>
            </div>
            <div className="mx-auto w-full max-w-md lg:max-w-none"><ClassList /></div>
          </div>
        </section>

        <HowItWorks />

        <Section id="rides" tone="surface">
          <Kicker>Ride types</Kicker>
          <H2>A ride for every occasion.</H2>
          <div className="mt-8"><ClassBrowser /></div>
        </Section>

        <Section id="cities">
          <Kicker>Coverage</Kicker>
          <H2>Eight towns. One network.</H2>
          <p className="mt-3 max-w-xl text-base text-ride-muted">Namibia as it actually is — coast, capital, Caprivi. Tap a pin.</p>
          <div className="mt-10"><TownMap /></div>
        </Section>

        <Section id="safety" tone="surface">
          <Kicker>Why Tuyeni</Kicker>
          <H2>Built for how Namibia actually rides.</H2>
          <p className="mt-3 max-w-xl text-base text-ride-muted">Safety, cash, and a local team.</p>
          <div className="mt-12"><WhyGrid /></div>
        </Section>

        <Section id="drive"><DriveBlock /></Section>

        <Section id="download" tone="surface">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Kicker>The app</Kicker>
              <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">Let’s go.</h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-ride-muted">
                Download Tuyeni for the most accurate pickup, live navigation, trip sharing, and exclusive ride options. Available for iOS and Android. E-hailing is operated by Tuyeni.
              </p>
              <div className="mt-7"><StoreBadges /></div>
              <div className="mt-6"><RideLink className="ride-btn ride-btn-solid">Get a ride</RideLink></div>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-ride-line">
              <img src={nightImg} alt="A Tuyeni ride waiting on a Windhoek street at night" loading="lazy" className="h-[380px] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ride-bg via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 font-rdisplay text-lg font-medium">Ready to ride? Open Tuyeni.</p>
            </div>
          </div>
        </Section>

        <Section id="faq">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <Kicker>FAQ</Kicker>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Questions, answered.</h2>
            </div>
            <FaqList className="mt-10" />
            <p className="mt-8 text-center text-sm text-ride-muted">
              More answers on the ride site: <RideLink path="/faq" className="inline-flex items-center gap-1 text-ride-accent hover:underline">Read the FAQ</RideLink>
            </p>
          </div>
        </Section>
      </div>
    </main>
  );
}
