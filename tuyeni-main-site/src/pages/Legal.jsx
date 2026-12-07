import usePageTitle from '../components/usePageTitle.js';
import HeroBackdrop from '../components/HeroBackdrop.jsx';
import privacy from '../content/privacy-policy.html?raw';
import terms from '../content/terms-of-service.html?raw';
import driver from '../content/driver-policy.html?raw';

// Legal text is the published tuyeni.app text, unchanged.
function Legal({ title, html }) {
  usePageTitle(title);
  return (
    <main className="pt-[72px]">
      <div className="relative overflow-hidden">
        <HeroBackdrop intensity="soft" />
        <div className="wrap relative z-10 grid gap-12 pb-28 pt-20 sm:pt-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label">Legal</p>
            <h1 className="display mt-6 text-[44px] text-white sm:text-[60px]">{title}</h1>
          </div>
          <div className="legal max-w-[68ch] lg:col-span-7 lg:col-start-6 lg:-mt-14" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
    </main>
  );
}

export const PrivacyPolicy = () => <Legal title="Privacy Policy" html={privacy} />;
export const TermsOfService = () => <Legal title="Terms of Service" html={terms} />;
export const DriverPolicy = () => <Legal title="Driver Policy" html={driver} />;
