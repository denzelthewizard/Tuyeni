import { NavLink } from 'react-router-dom';
import usePageTitle from '../components/usePageTitle.js';
import privacy from '../content/privacy-policy.html?raw';
import terms from '../content/terms-of-service.html?raw';
import driver from '../content/driver-policy.html?raw';

const all = [['Privacy Policy', '/privacy-policy'], ['Terms of Service', '/terms-of-service'], ['Driver Policy', '/driver-policy']];

// Legal text is the published tuyeni.app text, unchanged.
function Legal({ title, html }) {
  usePageTitle(title);
  return (
    <main id="main" className="wrap grid gap-12 pb-28 pt-12 sm:pt-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
      <div>
        <div className="lg:sticky lg:top-[112px]">
          <h1 className="t2">{title}</h1>
          <nav aria-label="Legal pages" className="mt-8 flex flex-wrap gap-x-6 gap-y-1 lg:flex-col">
            {all.map(([n, to]) => <NavLink key={to} to={to} className={({ isActive }) => `inline-flex min-h-[40px] items-center font-medium ${isActive ? 'text-royal' : 'text-navy hover:text-royal'}`}>{n}</NavLink>)}
          </nav>
        </div>
      </div>
      <div className="legal max-w-[68ch]" dangerouslySetInnerHTML={{ __html: html }} />
    </main>
  );
}

export const PrivacyPolicy = () => <Legal title="Privacy Policy" html={privacy} />;
export const TermsOfService = () => <Legal title="Terms of Service" html={terms} />;
export const DriverPolicy = () => <Legal title="Driver Policy" html={driver} />;
