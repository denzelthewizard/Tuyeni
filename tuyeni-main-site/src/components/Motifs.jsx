// Decorative panels only. The operations fragment is not real data.

function Frame({ children, caption }) {
  return (
    <figure>
      <div className="surface surface-hover relative overflow-hidden">
        <div className="jewel h-px w-full" />
        {children}
      </div>
      {caption && <figcaption className="mt-3 text-[11px] tracking-[0.04em] text-muted">{caption}</figcaption>}
    </figure>
  );
}

export function OperationsMotif() {
  const rows = [
    ['Fuel', 'Review', '#E58C8C'],
    ['Orders', 'Review', '#E58C8C'],
    ['Receipts', 'Follow up', '#E3C07E'],
    ['Hours and pay', 'Clear', '#8CC9AE'],
    ['Cash plan', 'Clear', '#8CC9AE'],
  ];
  return (
    <Frame caption="Illustration, not real data.">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <p className="text-[13px] text-white">Owner view</p>
        <p className="label !text-[10px]">Problems first</p>
      </div>
      <ul>
        {rows.map(([a, c, color]) => (
          <li key={a} className="flex items-center justify-between gap-4 border-b border-line px-6 py-4 last:border-b-0">
            <span className="text-[14px] text-white">{a}</span>
            <span className="inline-flex items-center gap-2 text-[12px] text-mist">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
              {c}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function RidesMotif() {
  return (
    <Frame>
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="route" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#3DD4F5" />
            <stop offset="1" stopColor="#1A5FE8" />
          </linearGradient>
        </defs>
        <g fill="rgba(231,237,244,0.03)" stroke="rgba(231,237,244,0.08)" strokeWidth="1">
          <rect x="28" y="28" width="80" height="56" />
          <rect x="124" y="28" width="52" height="92" />
          <rect x="192" y="28" width="88" height="44" />
          <rect x="296" y="28" width="76" height="70" />
          <rect x="28" y="176" width="100" height="68" />
          <rect x="248" y="168" width="70" height="52" />
          <rect x="332" y="200" width="40" height="72" />
        </g>
        <g stroke="rgba(231,237,244,0.06)" strokeWidth="1" fill="none">
          <path d="M0 120H400M0 248H400M160 0V300M288 0V300" />
        </g>
        <path
          d="M48 258C48 230 48 214 70 208C92 202 110 198 110 178C110 158 132 152 168 152C206 152 214 128 214 104C214 82 248 76 300 62C338 52 360 40 372 36"
          fill="none"
          stroke="url(#route)"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx="48" cy="260" r="5" fill="#3DD4F5" />
        <circle cx="48" cy="260" r="11" fill="none" stroke="#3DD4F5" strokeOpacity="0.35" />
        <circle cx="372" cy="36" r="5" fill="#1A5FE8" />
        <circle cx="372" cy="36" r="11" fill="none" stroke="#1A5FE8" strokeOpacity="0.4" />
        <text x="62" y="266" fill="rgba(231,237,244,0.5)" fontSize="9" fontFamily="Inter, sans-serif">Pickup</text>
        <text x="300" y="30" fill="rgba(231,237,244,0.5)" fontSize="9" fontFamily="Inter, sans-serif">Destination</text>
      </svg>
    </Frame>
  );
}

export function LabMotif() {
  const mark = (x, y, dx, dy) => (
    <g stroke="rgba(231,237,244,0.35)" strokeWidth="1" fill="none">
      <path d={`M${x} ${y + dy}V${y}H${x + dx}`} />
    </g>
  );
  return (
    <Frame>
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="labg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#3DD4F5" />
            <stop offset="1" stopColor="#1A5FE8" />
          </linearGradient>
        </defs>
        {mark(36, 28, 14, 14)}
        {mark(364, 28, -14, 14)}
        {mark(36, 272, 14, -14)}
        {mark(364, 272, -14, -14)}
        <g fill="none" stroke="rgba(231,237,244,0.1)" strokeWidth="1">
          <rect x="64" y="56" width="272" height="188" />
        </g>
        <g fill="rgba(231,237,244,0.08)">
          <rect x="84" y="80" width="160" height="6" rx="0" />
          <rect x="84" y="104" width="220" height="6" />
          <rect x="84" y="128" width="132" height="6" />
        </g>
        <rect x="84" y="168" width="88" height="44" fill="none" stroke="rgba(231,237,244,0.14)" />
        <rect x="184" y="168" width="88" height="44" fill="none" stroke="rgba(231,237,244,0.14)" />
        <rect x="84" y="168" width="88" height="2" fill="url(#labg)" />
        <path d="M84 228H232" stroke="url(#labg)" strokeWidth="1.25" />
      </svg>
    </Frame>
  );
}
