import { useState } from 'react';
import usePageTitle from '../components/usePageTitle.js';
import { RideNav } from '../components/RidePieces.jsx';

const fields = [['name', 'Full name', 'text', 'name'], ['phone', 'Phone number', 'tel', 'tel'], ['email', 'Email address', 'email', 'email'], ['city', 'Town you would drive in', 'text', 'address-level2']];

export default function DriveWithUs() {
  usePageTitle('Drive with us');
  const [f, setF] = useState({ name: '', phone: '', email: '', city: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  // Opens the visitor's own email app addressed to denzel@tuyeni.app. Nothing is sent to a server.
  const onSubmit = (e) => {
    e.preventDefault();
    const body = `Full name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nCity of operation: ${f.city}`;
    window.location.href = `mailto:denzel@tuyeni.app?subject=${encodeURIComponent('Driver application')}&body=${encodeURIComponent(body)}`;
  };
  return (
    <main id="main">
      <RideNav />
      <div className="wrap grid gap-14 pb-28 pt-12 sm:pt-20 lg:grid-cols-2 lg:gap-24">
        <div>
          <h1 className="t1 !text-[clamp(42px,5.4vw,78px)]">Become a Tuyeni driver.</h1>
          <p className="lede mt-8">Join our community and start earning on your own schedule. Fill in your details and send them to us.</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-6 lg:pt-3">
          {fields.map(([k, label, type, ac]) => (
            <div key={k}>
              <label htmlFor={k} className="font-semibold text-navy">{label}</label>
              <input id={k} type={type} autoComplete={ac} required value={f[k]} onChange={set(k)} className="field" />
            </div>
          ))}
          <button type="submit" className="btn">Write my application</button>
          <p className="small">This opens an email to denzel@tuyeni.app with your details filled in. Press send there to finish.</p>
        </form>
      </div>
    </main>
  );
}
