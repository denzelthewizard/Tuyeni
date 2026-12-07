const d = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  arrowLeft: 'M19 12H5M11 6l-6 6 6 6',
  menu: 'M4 8h16M4 16h16',
  close: 'M6 6l12 12M18 6L6 18',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  external: 'M7 17L17 7M8 7h9v9',
  lock: 'M7 11V8a5 5 0 0110 0v3M5 11h14v9H5z',
};
export default function Icon({ name, className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} aria-hidden="true">
      <path d={d[name]} />
    </svg>
  );
}
