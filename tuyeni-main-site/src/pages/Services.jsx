import usePageTitle from '../components/usePageTitle.js';
import PageHead from '../components/PageHead.jsx';
import { RideNav, RideLink, ClassGrid } from '../components/RidePieces.jsx';

export default function Services() {
  usePageTitle('Ride types');
  return (
    <main id="main">
      <RideNav />
      <PageHead title="A ride for every occasion." lede="Seven classes, from Economy to Business. You see the fare before you confirm."><RideLink className="btn">Get a ride</RideLink></PageHead>
      <div className="wrap pb-28"><ClassGrid /></div>
    </main>
  );
}
