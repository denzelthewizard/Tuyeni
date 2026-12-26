import { Link } from 'react-router-dom';
import usePageTitle from '../components/usePageTitle.js';
import PageHead from '../components/PageHead.jsx';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <main id="main">
      <PageHead title="This road ends here." lede="The page you asked for doesn’t exist, or it has moved.">
        <Link to="/" className="btn">Go to the home page</Link>
        <Link to="/contact" className="link">Contact us</Link>
      </PageHead>
    </main>
  );
}
