import { Link } from 'react-router-dom';
import usePageTitle from '../components/usePageTitle.js';
import PageHead from '../components/PageHead.jsx';
import ClosingBand from '../components/ClosingBand.jsx';
import Photo from '../components/Photo.jsx';

const parts = [
  ['Operations systems', 'An owner should be able to see what went wrong, where money is leaking, and whether the numbers can be trusted. We build systems that show exactly that.', '/operations'],
  ['E-hailing', 'A homegrown way to get around, with seven ride classes and the fare shown before you confirm.', '/rides'],
  ['Tuyeni Lens', 'A camera that says what is happening, and for how long. The live demo runs in your browser.', '/lens'],
  ['AI training', 'Hands-on sessions that teach teams to use AI tools and agents on their own work.', '/ai-training'],
  ['Tuyeni Lab', 'When a business needs software made to fit the way it actually works, Tuyeni Lab builds it.', '/lab'],
];
const commit = [
  ['Safety Above All', 'From rigorous driver screening and vehicle inspections to in-app safety features like trip sharing, your peace of mind is our top priority. Every journey with Tuyeni is a journey you can trust.'],
  ['Empowering Local Drivers', 'We believe in building our community from within. By providing flexible opportunities and reliable earnings, we empower local Namibian drivers to succeed and thrive. When our drivers succeed, our communities succeed.'],
  ['Reliability & Innovation', 'Leveraging modern technology, we are dedicated to providing a seamless, on-time, and hassle-free experience. From transparent pricing to 24/7 support, we are constantly innovating to serve you better.'],
];

export default function About() {
  usePageTitle('About');
  return (
    <main id="main">
      <PageHead title="Tuyeni means “let’s go”." lede="We are a Namibian company, based in Windhoek. We build and run practical services and tools for Namibia, across more than one field." />
      <Photo photo="road" eager position="50% 45%" className="h-[46vh] min-h-[300px] w-full sm:h-[64vh]" />

      <section className="section wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <h2 className="t2">Five kinds of work, one company</h2>
        <div className="rows">
          {parts.map(([t, d, to]) => (
            <div key={t} className="grid gap-2 sm:grid-cols-[190px_1fr] sm:gap-6">
              <h3 className="text-[20px] font-semibold leading-snug"><Link to={to} className="link">{t}</Link></h3><p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-wash">
        <div className="section wrap">
          <h2 className="t2 max-w-[16ch]">Our commitment to riders and drivers</h2>
          <p className="lede mt-6 !max-w-[66ch]">Our mission is to provide Namibia with a world-class, homegrown transportation solution that is safe, reliable, and accessible for all. We are committed to empowering our local communities and reimagining the journey for the modern world.</p>
          <div className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-14">
            {commit.map(([t, d]) => <div key={t}><h3 className="t3">{t}</h3><p className="mt-3">{d}</p></div>)}
          </div>
        </div>
      </section>
      <ClosingBand />
    </main>
  );
}
