import { useState } from 'react';
import BranchBar from '../components/BranchBar.jsx';
import Icon from '../components/Icons.jsx';
import usePageTitle from '../components/usePageTitle.js';
import HeroBackdrop from '../components/HeroBackdrop.jsx';

const field = 'mt-3 block w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-[16px] text-white placeholder-muted focus:border-white focus:outline-none focus:ring-0';

export default function DriveWithUs() {
  usePageTitle('Drive with us');
  const [f, setF] = useState({ name: '', phone: '', email: '', city: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  // Opens the visitor's own email app addressed to drivers@tuyeni.com. Nothing is sent to a server.
  const onSubmit = (e) => {
    e.preventDefault();
    const body = `Full name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nCity of operation: ${f.city}`;
    window.location.href = `mailto:drivers@tuyeni.com?subject=${encodeURIComponent('Driver application')}&body=${encodeURIComponent(body)}`;
  };
  return (
    <main>
      <div className="relative overflow-hidden">
        <HeroBackdrop intensity="soft" />
        <div className="relative z-10">
      <BranchBar />
      <div className="wrap grid gap-16 pb-28 pt-20 sm:pt-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label">Drivers</p>
          <h1 className="display mt-6 text-[44px] text-white sm:text-[64px]">Become a Tuyeni Driver</h1>
          <p className="body mt-8 max-w-sm">Join our community and start earning on your own schedule. Fill out the form below to begin your journey.</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-10 lg:col-span-6 lg:col-start-7">
          {[['name', 'Full Name', 'text'], ['phone', 'Phone Number', 'tel'], ['email', 'Email Address', 'email'], ['city', 'City of Operation', 'text']].map(([k, label, type]) => (
            <div key={k}>
              <label htmlFor={k} className="label">{label}</label>
              <input id={k} type={type} required value={f[k]} onChange={set(k)} className={field} />
            </div>
          ))}
          <div className="pt-2">
            <button type="submit" className="btn-solid">Submit Application <Icon name="arrow" /></button>
            <p className="mt-5 text-[13px] text-muted">This opens an email to drivers@tuyeni.com with your details ready to send.</p>
          </div>
        </form>
      </div>
        </div>
      </div>
    </main>
  );
}
