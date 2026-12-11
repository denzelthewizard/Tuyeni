import { Link } from 'react-router-dom';
import Mark from './Mark.jsx';
import Icon from './Icons.jsx';
import { LAB_URL } from '../lab.js';
import { EHAILING_URL } from '../config.js';

const cols = [
  ['Company', [['About', '/about'], ['Contact', '/contact']]],
  ['Operations systems', [['Overview', '/operations'], ['SiteBook', '/operations#sitebook']]],
  ['E-hailing', [['Overview', EHAILING_URL, true], ['Drive with us', `${EHAILING_URL.replace(/\/$/, '')}/drive`, true], ['FAQs', `${EHAILING_URL.replace(/\/$/, '')}/faq`, true], ['Ride types', '/services']]],
  ['Tuyeni Lens', [['Live demo', '/lens']]],
  ['AI training', [['Overview', '/ai-training']]],
  ['Tuyeni Lab', [['Visit the lab', LAB_URL, true]]],
  ['Legal', [['Privacy Policy', '/privacy-policy'], ['Terms of Service', '/terms-of-service'], ['Driver Policy', '/driver-policy']]],
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="wrap pb-12 pt-20">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link to="/"><Mark /></Link>
            <p className="body mt-7 max-w-xs">Tuyeni is a Namibian company, based in Windhoek. We build and run practical services and tools for Namibia.</p>
            <p className="mt-8 text-[13px] leading-relaxed text-mist">
              116 Andimba Toivo Ya Toivo Street<br />Windhoek, Namibia
            </p>
            <a className="mt-3 inline-block text-[13px] text-white hover:text-mist" href="mailto:denzel@tuyeni.app">denzel@tuyeni.app</a>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-6 lg:gap-8">
            {cols.map(([h, items]) => (
              <div key={h}>
                <p className="label">{h}</p>
                <ul className="mt-5 space-y-3 text-[14px]">
                  {items.map(([n, to, ext]) => (
                    <li key={n}>
                      {ext ? (
                        <a className="link-quiet inline-flex items-center gap-1.5" href={to} target="_blank" rel="noopener noreferrer">
                          {n}<Icon name="external" className="h-3 w-3 opacity-70" />
                        </a>
                      ) : (
                        <Link className="link-quiet" to={to}>{n}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-20 border-t border-line pt-8 text-[12px] leading-relaxed text-muted">
          <p>© 2026 Tuyeni Lab Innovations CC (Registration CC/2025/06696). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
