import BranchBar from '../components/BranchBar.jsx';
import usePageTitle from '../components/usePageTitle.js';
import { RideLink, Kicker, ClassGrid } from '../components/ride/RideParts.jsx';

export default function Services() {
  usePageTitle('Ride types');
  return (
    <main className="bg-canvas">
      <BranchBar />
      <div className="ride-skin">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <Kicker>E-hailing · operated by Tuyeni</Kicker>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold sm:text-5xl">A ride for every occasion.</h1>
          <p className="mt-4 max-w-xl text-base text-ride-muted">Seven classes, from Economy to Business. You see the fare before you confirm.</p>
          <div className="mt-12"><ClassGrid /></div>
          <div className="mt-12"><RideLink className="ride-btn ride-btn-solid">Get a ride</RideLink></div>
        </div>
      </div>
    </main>
  );
}
