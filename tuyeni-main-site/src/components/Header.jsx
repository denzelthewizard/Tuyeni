import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Mark from './Mark.jsx';
import Icon from './Icons.jsx';
import { EHAILING_URL } from '../config.js';

const nav = [
  { name: 'Operations', to: '/operations' },
  { name: 'E-hailing', href: EHAILING_URL },
  { name: 'Lens', to: '/lens' },
  { name: 'AI training', to: '/ai-training' },
  { name: 'Lab', to: '/lab' },
  { name: 'Company', to: '/about' },
];

function Item({ n, className, activeClass = '' }) {
  if (n.href) {
    return <a href={n.href} target="_blank" rel="noopener noreferrer" className={className}>{n.name}<Icon name="external" className="h-3.5 w-3.5" /><span className="sr-only">(opens the ride site)</span></a>;
  }
  return <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `${className} ${isActive ? activeClass : ''}`}>{n.name}</NavLink>;
}

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return undefined;
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    const wide = window.matchMedia('(min-width: 1024px)');
    const close = () => setOpen(false);
    window.addEventListener('keydown', esc); wide.addEventListener('change', close);
    return () => { window.removeEventListener('keydown', esc); wide.removeEventListener('change', close); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-white focus:px-4 focus:py-2 focus:text-navy">Skip to content</a>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link to="/" aria-label="Tuyeni home"><Mark /></Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Item key={n.name} n={n} activeClass="!text-royal" className="inline-flex items-center gap-1 py-2 text-[16px] font-medium text-navy transition-colors hover:text-royal" />
          ))}
          <Link to="/contact" className="btn btn-sm ml-2">Contact us</Link>
        </nav>
        <button ref={btn} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" className="-mr-2 inline-flex h-11 items-center gap-2 px-2 text-[16px] font-semibold text-navy lg:hidden">
          {open ? 'Close' : 'Menu'}<Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Mobile" className="absolute inset-x-0 top-[72px] h-[calc(100dvh-72px)] overflow-y-auto bg-white lg:hidden">
          <div className="wrap flex min-h-full flex-col pb-8 pt-2">
            {[{ name: 'Home', to: '/' }, ...nav].map((n) => (
              <Item key={n.name} n={n} activeClass="!text-royal" className="t2 flex items-center justify-between border-b border-line py-4 !text-[32px]" />
            ))}
            <Link to="/contact" className="btn mt-8 self-start">Contact us</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
