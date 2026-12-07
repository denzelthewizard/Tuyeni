// Shared editorial page opening: small tracked label, display headline, optional lede.
export default function PageHead({ label, title, lede, children, top = true }) {
  return (
    <section className={`${top ? 'pt-[72px]' : ''}`}>
      <div className="wrap pb-16 pt-20 sm:pb-24 sm:pt-28">
        {label && <p className="label">{label}</p>}
        <h1 className="display mt-6 max-w-5xl text-[44px] text-white sm:text-[68px] lg:text-[88px]">{title}</h1>
        {lede && <p className="lede mt-8 max-w-2xl">{lede}</p>}
        {children}
      </div>
    </section>
  );
}
