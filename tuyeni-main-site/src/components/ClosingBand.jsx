import { Link } from 'react-router-dom';
import Icon from './Icons.jsx';
import Reveal from './Reveal.jsx';

export default function ClosingBand({
  label = 'Contact',
  title = 'Talk to us.',
  text = 'Whether you want to know about operations systems, e-hailing, or work from the lab, write to us in Windhoek.',
}) {
  return (
    <section className="relative overflow-hidden border-t border-line bg-ink">
      <div className="pointer-events-none absolute -left-20 top-0 h-full w-1/2 opacity-40" style={{ background: 'radial-gradient(circle at 0% 50%, rgba(26,95,232,0.18), transparent 60%)' }} />
      <Reveal className="wrap py-24 sm:py-36">
        <p className="label">{label}</p>
        <h2 className="display mt-8 text-[52px] text-white sm:text-[96px]">{title}</h2>
        <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="lede max-w-xl">{text}</p>
          <div className="flex flex-wrap gap-3">
            <a href="mailto:denzel@tuyeni.app" className="btn-solid">denzel@tuyeni.app</a>
            <Link to="/contact" className="btn-line">Contact <Icon name="arrow" /></Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
