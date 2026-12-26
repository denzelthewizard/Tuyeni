import usePageTitle from '../components/usePageTitle.js';
import PageHead from '../components/PageHead.jsx';
import ClosingBand from '../components/ClosingBand.jsx';
import FuelCheck from '../components/FuelCheck.jsx';
import Photo from '../components/Photo.jsx';
import SiteBookDashboard from '../mocks/SiteBookDashboard.jsx';

const mail = (s) => `mailto:denzel@tuyeni.app?subject=${encodeURIComponent(s)}`;

const problems = [
  ['Fuel that doesn’t add up', 'More fuel drawn than the hours, the kilometres and the tank can explain.'],
  ['Orders that don’t match', 'Something ordered, something delivered, and a different amount invoiced.'],
  ['Hours that don’t line up', 'Time on the clock that doesn’t line up with a project, or with pay.'],
  ['Spend with no receipt', 'Money gone out with no photo of the receipt behind it.'],
];
const day = [
  ['At the gate', 'Workers clock in, even when there is no signal.'],
  ['At the pump', 'Fuel is recorded as it is drawn, against the machine that takes it.'],
  ['At the counter', 'The receipt is photographed and kept with the spend it belongs to.'],
  ['At delivery', 'What arrived is matched to what was ordered, then to the invoice.'],
  ['On the owner’s phone', 'Where two records disagree, that is what they see first.'],
];
const caps = [
  ['Logins, roles and an audit trail', 'Everyone has their own login and a role. Changes leave a trail of who did what.'],
  ['Projects', 'Each job is its own project, so hours, spend and orders land where they belong.'],
  ['Hours and pay', 'Recorded hours flow into pay, so the two are always talking about the same time.'],
  ['Fuel, checked', 'Fuel is checked against the hour meter, the odometer and the tank.'],
  ['Budget and a short cash plan', 'A budget per project and a short cash plan, so you know what is coming and going.'],
  ['Client claims', 'Keep client claims tied to the work that was recorded on the project.'],
  ['Exports', 'Take your records out as files whenever you need them.'],
  ['Hosting and backups', 'Hosted separately. Backed up every day.'],
];

export default function Operations() {
  usePageTitle('Operations systems');
  return (
    <main id="main">
      <PageHead wide title="See what went wrong, and where the money is leaking." lede="Our systems record the work as it happens, then check one record against another. So the picture you get is the one that actually took place.">
        <a href={mail('Operations systems enquiry')} className="btn">Ask about a system</a>
      </PageHead>

      <section className="relative">
        <Photo photo="aerial" eager position="50% 30%" className="absolute inset-x-0 top-[12%] h-[76%] w-full sm:top-[18%] sm:h-[64%]" />
        <div className="wrap relative"><SiteBookDashboard className="mx-auto max-w-[1120px]" brand="Operations" /></div>
      </section>

      <section className="section wrap">
        <h2 className="t2 max-w-[18ch]">What an owner is usually left to chase</h2>
        <div className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2">
          {problems.map(([t, d]) => (
            <div key={t}><h3 className="t3">{t}</h3><p className="copy mt-3">{d}</p></div>
          ))}
        </div>
      </section>

      <section className="wrap pb-20 sm:pb-28 lg:pb-36">
        <h2 className="t2 max-w-[18ch]">Try the first check yourself</h2>
        <p className="lede mt-6">Fuel against hours. If they don’t agree, someone should ask why before the month ends.</p>
        <div className="mt-10"><FuelCheck /></div>
      </section>

      <section className="on-blue bg-navy text-white/85">
        <div className="section wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="t2 !text-white">One day on site, recorded once</h2>
            <p className="mt-6 max-w-[42ch] text-[19px]">The record is made on the day, by the person doing the work. Nobody rebuilds it afterwards.</p>
          </div>
          <ol>
            {day.map(([t, d]) => (
              <li key={t} className="grid gap-1 border-t border-white/25 py-6 sm:grid-cols-[210px_1fr] sm:gap-6">
                <h3 className="text-[20px] font-semibold text-white">{t}</h3><p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="what-it-does" className="section wrap">
        <h2 className="t2">What is inside</h2>
        <dl className="mt-12 grid gap-x-16 lg:grid-cols-2">
          {caps.map(([t, d]) => (
            <div key={t} className="grid gap-1 border-t border-line py-6 sm:grid-cols-[200px_1fr] sm:gap-6">
              <dt className="font-semibold text-navy">{t}</dt><dd>{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="sitebook" className="bg-wash">
        <div className="section wrap grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="t2">SiteBook</h2>
            <p className="lede mt-6">Our operations system for construction. Clock-in at the gate, photo receipts, fuel checked against meters and tank, orders matched to deliveries and invoices, and an owner view that puts the problems first.</p>
            <a href={mail('SiteBook enquiry')} className="btn mt-8">Ask about SiteBook</a>
          </div>
          <div>
            <h2 className="t2">Your records stay yours</h2>
            <p className="lede mt-6">The business that uses our system owns its data and can export it at any time. The software remains Tuyeni’s, provided to you under a licence.</p>
          </div>
        </div>
      </section>

      <ClosingBand title="Want to see one?" text="Tell us how your business runs and we can walk you through what a system would look like for you." cta="Ask about a system" subject="Operations systems enquiry" />
    </main>
  );
}
