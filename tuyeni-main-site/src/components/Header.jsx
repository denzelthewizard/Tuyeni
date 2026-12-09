import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Mark from './Mark.jsx';
import Icon from './Icons.jsx';
import { LAB_URL } from '../lab.js';
import { EHAILING_URL } from '../config.js';

const nav = [
  { name: 'Operations systems', short: 'Operations', to: '/operations', match: ['/operations'] },
  { name: 'E-hailing', href: EHAILING_URL },
  { name: 'Lens', to: '/lens', match: ['/lens'] },
  { name: 'AI training', short: 'Training', to: '/ai-training', match: ['/ai-training'] },
  { name: 'Tuyeni Lab', href: LAB_URL },
  { name: 'Company', to: '/about', match: ['/about'] },
];

function NavItem({ n, className, children, onClick }) {
  if (n.href) {
    return (
      <a href={n.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {children}
        <Icon name="external" className="h-3.5 w-3.5 opacity-70" />
      </a>
    );
  }
  return <NavLink to={n.to} className={className} onClick={onClick}>{children}</NavLink>;
}

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f(); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? 'border-b border-line bg-canvas/80 backdrop-blur-md' : 'border-b border-transparent bg-canvas/0'}`}>
        <div className="wrap flex h-[72px] items-center justify-between">
          <Link to="/" aria-label="Tuyeni home"><Mark /></Link>
          <nav className="hidden items-center gap-6 lg:gap-9 md:flex" aria-label="Main">
            {nav.map((n) => {
              const active = n.match?.includes(pathname);
              return (
                <NavItem key={n.name} n={n} className={`relative inline-flex items-center gap-1.5 py-2 text-[13px] tracking-[0.02em] transition-colors ${active ? 'text-white' : 'text-mist hover:text-white'}`}>
                  <span className="lg:hidden">{n.short || n.name}</span><span className="hidden lg:inline">{n.name}</span>
                  {active && <span className="jewel absolute inset-x-0 -bottom-px h-px" />}
                </NavItem>
              );
            })}
            <Link to="/contact" className="btn-line !h-9 !px-4">Contact</Link>
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <Link to="/contact" className="btn-line !h-9 !px-3.5">Contact</Link>
            <button type="button" onClick={() => setOpen(true)} className="p-2 text-white" aria-label="Open menu"><Icon name="menu" className="h-6 w-6" /></button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-[100] bg-canvas transition-opacity duration-200 md:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        <div className="wrap flex h-[72px] items-center justify-between">
          <Link to="/" aria-label="Tuyeni home"><Mark /></Link>
          <button type="button" onClick={() => setOpen(false)} className="p-2 text-white" aria-label="Close menu"><Icon name="close" className="h-6 w-6" /></button>
        </div>
        <nav className="wrap mt-10 flex flex-col" aria-label="Mobile">
          {[{ name: 'Home', to: '/' }, ...nav].map((n) => (
            n.href ? (
              <a key={n.name} href={n.href} target="_blank" rel="noopener noreferrer" className="rule flex items-center justify-between py-5 font-display text-[32px] font-medium tracking-[-0.02em] text-white">
                {n.name}<Icon name="external" className="h-5 w-5 text-muted" />
              </a>
            ) : (
              <Link key={n.name} to={n.to} className="rule flex items-center justify-between py-5 font-display text-[32px] font-medium tracking-[-0.02em] text-white">
                {n.name}<Icon name="arrow" className="h-5 w-5 text-muted" />
              </Link>
            )
          ))}
          <div className="rule pt-8"><Link to="/contact" className="btn-solid w-full">Contact</Link></div>
        </nav>
      </div>
    </>
  );
}
