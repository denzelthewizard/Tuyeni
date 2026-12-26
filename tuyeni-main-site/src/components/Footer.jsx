import { Link } from 'react-router-dom';
import Mark from './Mark.jsx';
import Icon from './Icons.jsx';
import { EHAILING_URL, ehailingLink } from '../config.js';

const cols = [
  ['What we do', [['Operations systems', '/operations'], ['SiteBook', '/operations#sitebook'], ['Tuyeni Lens', '/lens'], ['AI training', '/ai-training'], ['Tuyeni Lab', '/lab']]],
  ['E-hailing', [['The ride site', EHAILING_URL, true], ['Ride types', '/services'], ['Drive with us', ehailingLink('/drive'), true], ['Questions', ehailingLink('/faq'), true]]],
  ['Company', [['About', '/about'], ['Contact', '/contact'], ['Privacy Policy', '/privacy-policy'], ['Terms of Service', '/terms-of-service'], ['Driver Policy', '/driver-policy']]],
];
const cls = 'inline-flex min-h-[36px] items-center gap-1.5 text-white/80 transition-colors hover:text-white';

export default function Footer() {
  return (
    <footer className="on-blue bg-navy text-white/80">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-12 py-16 sm:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:py-20">
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <Link to="/" aria-label="Tuyeni home" className="inline-block"><Mark light /></Link>
          <p className="mt-6 max-w-[30ch]">Practical services and tools for Namibia, built and run in Windhoek.</p>
          <p className="mt-6">116 Andimba Toivo Ya Toivo Street<br />Windhoek, Namibia</p>
          <a className="link mt-4" href="mailto:denzel@tuyeni.app">denzel@tuyeni.app</a>
        </div>
        {cols.map(([h, items]) => (
          <div key={h}>
            <h2 className="text-[17px] font-semibold text-white">{h}</h2>
            <ul className="mt-3 text-[16px]">
              {items.map(([n, to, ext]) => (
                <li key={n}>
                  {ext
                    ? <a className={cls} href={to} target="_blank" rel="noopener noreferrer">{n}<Icon name="external" className="h-3.5 w-3.5" /></a>
                    : <Link className={cls} to={to}>{n}</Link>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap text-[14px] text-white/70">
        <p className="border-t border-white/20 py-6">© 2026 Tuyeni Lab Innovations CC (Registration CC/2025/06696). All rights reserved.</p>
      </div>
    </footer>
  );
}
