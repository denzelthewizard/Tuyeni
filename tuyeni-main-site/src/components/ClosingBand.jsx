import mark from '../assets/t-mark.png';

/** Closing block on the brand blue, with the T cropped large behind it. */
export default function ClosingBand({
  title = 'Talk to us.',
  text = 'Tell us what you are trying to run, fix or build. You will be writing to the people who do the work, in Windhoek.',
  cta = 'Write to us',
  subject = '',
}) {
  return (
    <section className="on-blue brand-field relative overflow-hidden text-white">
      <img src={mark} alt="" loading="lazy" className="pointer-events-none absolute -bottom-[18%] right-[-6%] hidden h-[135%] w-auto max-w-none opacity-[0.13] brightness-0 invert md:block" />
      <div className="wrap relative py-24 sm:py-32">
        <h2 className="t1 max-w-[14ch] !text-white">{title}</h2>
        <p className="mt-7 max-w-[46ch] text-[19px] leading-[1.6] text-white sm:text-[21px]">{text}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a href={`mailto:denzel@tuyeni.app${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`} className="btn btn-white">{cta}</a>
          <span className="text-[18px] font-medium">denzel@tuyeni.app</span>
        </div>
      </div>
    </section>
  );
}
