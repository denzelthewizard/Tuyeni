import { useState } from 'react';
import usePageTitle from '../components/usePageTitle.js';
import Photo from '../components/Photo.jsx';

const topics = ['General enquiry', 'Operations systems', 'Tuyeni Lens', 'AI training', 'Custom software', 'Driver support'];

export default function Contact() {
  usePageTitle('Contact');
  const [topic, setTopic] = useState(topics[0]);
  const [msg, setMsg] = useState('');
  const [copied, setCopied] = useState(false);
  // Opens the visitor's own email app. Nothing is sent to a server.
  const href = `mailto:denzel@tuyeni.app?subject=${encodeURIComponent(topic)}${msg ? `&body=${encodeURIComponent(msg)}` : ''}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText('denzel@tuyeni.app'); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* the address is on the page */ }
  };
  return (
    <main id="main">
      <div className="wrap grid gap-14 pb-20 pt-12 sm:pb-28 sm:pt-20 lg:grid-cols-2 lg:gap-24">
        <div>
          <h1 className="t1">Get in touch.</h1>
          <p className="lede mt-8">We’re a small team in Windhoek. Tell us what you need and it goes straight to the people who do the work.</p>
          <div className="rows mt-12">
            <div>
              <h2 className="font-semibold text-navy">Email</h2>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
                <a href="mailto:denzel@tuyeni.app" className="link text-[20px]">denzel@tuyeni.app</a>
                <button type="button" onClick={copy} className="min-h-[44px] font-semibold text-navy hover:text-royal" aria-live="polite">{copied ? 'Copied' : 'Copy address'}</button>
              </div>
            </div>
            <div>
              <h2 className="font-semibold text-navy">Address</h2>
              <p className="mt-1">116 Andimba Toivo Ya Toivo Street, Windhoek, Namibia</p>
              <a className="link mt-2" href="https://www.google.com/maps/search/?api=1&query=116+Andimba+Toivo+Ya+Toivo+Street+Windhoek+Namibia" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
            </div>
          </div>
        </div>
        <div className="rounded-[6px] bg-wash p-6 sm:p-10">
          <fieldset>
            <legend className="font-semibold text-navy">What is it about?</legend>
            <div className="mt-4 flex flex-wrap gap-2">
              {topics.map((t) => (
                <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)}
                  className={`min-h-[44px] rounded-[5px] px-4 text-[16px] font-medium transition-colors ${t === topic ? 'bg-royal text-white' : 'bg-white text-navy hover:bg-[#DCEBFF]'}`}>{t}</button>
              ))}
            </div>
          </fieldset>
          <label htmlFor="msg" className="mt-8 block font-semibold text-navy">Your message</label>
          <textarea id="msg" rows="7" value={msg} onChange={(e) => setMsg(e.target.value)} className="field" />
          <a href={href} className="btn mt-6">Write the email</a>
          <p className="small mt-5">This opens your email app with everything filled in. Press send there to finish.</p>
        </div>
      </div>
      <Photo photo="aerial" position="50% 35%" className="h-[38vh] min-h-[260px] w-full sm:h-[52vh]" />
    </main>
  );
}
