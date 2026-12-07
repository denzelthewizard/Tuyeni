import { Link } from 'react-router-dom';
import BranchBar from '../components/BranchBar.jsx';
import usePageTitle from '../components/usePageTitle.js';
import { RideLink, Kicker, FaqList } from '../components/ride/RideParts.jsx';

export default function Faq() {
  usePageTitle('FAQs');
  return (
    <main className="bg-canvas">
      <BranchBar />
      <div className="ride-skin">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-28">
          <Kicker>E-hailing · operated by Tuyeni</Kicker>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Questions, answered.</h1>
          <p className="mt-4 text-base text-ride-muted">
            If you don’t see yours, <Link to="/contact" className="text-ride-accent hover:underline">contact us</Link> or read the full FAQ on the ride site.
          </p>
          <FaqList className="mt-10" />
          <div className="mt-10"><RideLink path="/faq" className="ride-btn ride-btn-solid">Open the ride-site FAQ</RideLink></div>
        </div>
      </div>
    </main>
  );
}
