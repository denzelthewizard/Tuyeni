import { Link } from 'react-router-dom';
import usePageTitle from '../components/usePageTitle.js';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <main className="pt-[72px]">
      <div className="wrap py-40">
        <p className="label">404</p>
        <h1 className="display mt-6 text-[56px] text-white">Page not found</h1>
        <Link to="/" className="btn-line mt-12">Back to Tuyeni</Link>
      </div>
    </main>
  );
}
