import { Link } from 'react-router-dom';
import usePageTitle from '../components/usePageTitle.js';
import PageHead from '../components/PageHead.jsx';
import ClosingBand from '../components/ClosingBand.jsx';

const builds = [
  ['A system for running the business', 'Bookings, stock, tabs, hours, orders and invoices in one place, in the words your people already use.'],
  ['A dashboard for owners', 'The few things that need attention, before the wall of figures.'],
  ['Computer vision', 'Counting, watching and timing work with ordinary cameras. Tuyeni Lens is ours.'],
  ['3D and interactive tools', 'Charts you can turn, maps you can tap, plans your customers can explore.'],
  ['AI for your team', 'Agents and daily briefs built on your own sheets and email, checked before they reach anyone.'],
  ['Websites', 'For a launch, a service or a book. Fast on a phone with a weak signal.'],
];
const steps = [
  ['We see how you work', 'On site, with the people who do the work. We learn your words and your problems.'],
  ['You get a working demo', 'Not slides. Something you can tap through, with your own kind of data.'],
  ['We build it with your team', 'Small releases, tested by the people who will use it.'],
  ['We run it and improve it', 'Hosted, backed up and supported from Windhoek. Your data stays yours.'],
];

export default function Lab() {
  usePageTitle('Tuyeni Lab');
  return (
    <main id="main">
      <PageHead title="Software, built to fit." lede="When a business needs software made to fit the way it actually works, Tuyeni Lab designs and builds it, from Windhoek.">
        <a href="mailto:denzel@tuyeni.app?subject=Tuyeni%20Lab%20project" className="btn">Start a project</a>
      </PageHead>

      <section className="on-blue brand-field text-white">
        <div className="section wrap">
          <h2 className="t2 max-w-[18ch] !text-white">What people ask us to build</h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {builds.map(([t, d]) => <div key={t} className="border-t-2 border-white/50 pt-5"><h3 className="t3 !text-white">{t}</h3><p className="mt-3 text-white">{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="t2">From a conversation to software you use every day</h2>
          <p className="lede mt-6">You see something working before you commit to the whole thing.</p>
        </div>
        <ol className="rows">
          {steps.map(([t, d], i) => (
            <li key={t} className="grid grid-cols-[56px_1fr] items-baseline"><span className="title tnum text-[34px] !text-royal">{i + 1}</span><div><h3 className="t3">{t}</h3><p className="copy mt-2">{d}</p></div></li>
          ))}
        </ol>
      </section>

      <section className="bg-wash">
        <div className="section wrap grid gap-14 lg:grid-cols-2">
          <div><h2 className="t2">SiteBook</h2><p className="lede mt-6">An operations system for construction that opens on what went wrong.</p><Link to="/operations#sitebook" className="link mt-6">See SiteBook</Link></div>
          <div><h2 className="t2">Tuyeni Lens</h2><p className="lede mt-6">A camera that says what people are doing and for how long. It runs live in your browser.</p><Link to="/lens" className="link mt-6">Open the live demo</Link></div>
        </div>
      </section>

      <ClosingBand title="What slows you down?" text="Tell us about the job you are tired of doing by hand. We’ll come back with an honest plan and a clear quote." cta="Start a project" subject="Tuyeni Lab project" />
    </main>
  );
}
