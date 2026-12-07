// Store links stay href="#" placeholders, as on the live site, until real listings exist.
const Apple = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
    <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.19-1.73-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.67-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.31-.89-2.33-3.54zM14.18 6.13c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.58-2.57 1.32-.56.65-1.06 1.69-.92 2.69.98.08 1.97-.5 2.58-1.23z" />
  </svg>
);
const Play = () => (
  <svg viewBox="0 0 24 24" className="h-[16px] w-[16px]" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M5 3.5v17l14.5-8.5L5 3.5z" strokeLinejoin="round" />
  </svg>
);

export default function StoreButtons({ className = '', tone = 'line' }) {
  const cls = tone === 'solid' ? 'btn-solid' : 'btn-line';
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href="#" className={`${cls} min-w-[176px]`}><Apple /> App Store</a>
      <a href="#" className={`${cls} min-w-[176px]`}><Play /> Google Play</a>
    </div>
  );
}
