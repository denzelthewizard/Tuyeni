import { Link, NavLink } from 'react-router-dom';
import Icon from './Icons.jsx';
import { EHAILING_URL, ehailingLink } from '../config.js';

const ext = 'inline-flex items-center gap-1 link-quiet';

// Thin sub-navigation that marks the e-hailing pages as a branch of Tuyeni.
// Everything that books, drives or answers questions lives on the ride site and opens in a new tab.
export default function BranchBar() {
  return (
    <div className="mt-[72px] border-b border-line">
      <div className="wrap flex h-12 items-center gap-6 overflow-x-auto whitespace-nowrap text-[13px]">
        <Link to="/" className="link-quiet">Tuyeni</Link>
        <span className="text-muted">/</span>
        <span className="text-white">E-hailing</span>
        <span className="mx-2 h-4 w-px bg-line-strong" />
        <NavLink to="/rides" end className={({ isActive }) => (isActive ? 'text-white' : 'link-quiet')}>Overview</NavLink>
        <NavLink to="/services" className={({ isActive }) => (isActive ? 'text-white' : 'link-quiet')}>Ride types</NavLink>
        <a href={ehailingLink('/faq')} target="_blank" rel="noopener noreferrer" className={ext}>FAQs<Icon name="external" className="h-3 w-3" /></a>
        <a href={ehailingLink('/drive')} target="_blank" rel="noopener noreferrer" className={ext}>Drive with Tuyeni<Icon name="external" className="h-3 w-3" /></a>
        <a href={EHAILING_URL} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex shrink-0 items-center gap-1.5 border border-line-strong px-3 py-1.5 text-white transition-colors hover:border-white/50">
          Get a ride<Icon name="external" className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
