import usePageTitle from '../components/usePageTitle.js';
import PageHead from '../components/PageHead.jsx';
import { RideNav, FaqList, FaqMore } from '../components/RidePieces.jsx';

export default function Faq() {
  usePageTitle('FAQs');
  return (
    <main id="main">
      <RideNav />
      <PageHead title="Questions, answered." />
      <div className="wrap pb-28"><div className="max-w-[860px]"><FaqList /><FaqMore /></div></div>
    </main>
  );
}
