/** Opening of an inner page: one large statement, one paragraph, the actions. */
export default function PageHead({ title, lede, children, wide = false }) {
  return (
    <div className="wrap pb-14 pt-12 sm:pb-20 sm:pt-20">
      <h1 className={`t1 ${wide ? 'max-w-[17ch]' : 'max-w-[15ch]'}`}>{title}</h1>
      {(lede || children) && (
        <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
          {lede && <p className="lede">{lede}</p>}
          {children && <div className="flex flex-shrink-0 flex-wrap items-center gap-x-7 gap-y-4">{children}</div>}
        </div>
      )}
    </div>
  );
}
