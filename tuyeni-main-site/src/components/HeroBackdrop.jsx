import t from '../assets/t-mark.png';
import grain from '../assets/grain.png';

// Quiet atmosphere for the top of a page: a soft brand glow, faint dune contours, a cropped T, and fine grain.
export default function HeroBackdrop({ intensity = 'full' }) {
  const soft = intensity === 'soft';
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -left-1/4 top-[-20%] h-[70%] w-[80%] rounded-full blur-3xl"
        style={{ background: `radial-gradient(circle, rgba(26,95,232,${soft ? 0.14 : 0.22}) 0%, transparent 68%)` }}
      />
      <div
        className="absolute -right-1/4 top-[10%] h-[60%] w-[70%] rounded-full blur-3xl"
        style={{ background: `radial-gradient(circle, rgba(61,212,245,${soft ? 0.07 : 0.13}) 0%, transparent 70%)` }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
        <path d="M-40 620C180 560 320 700 540 640C760 580 900 720 1120 650C1280 600 1380 680 1500 640" stroke="rgba(231,237,244,0.07)" strokeWidth="1" />
        <path d="M-40 690C200 630 360 780 580 710C800 640 960 800 1180 720C1320 670 1400 760 1500 720" stroke="rgba(61,212,245,0.07)" strokeWidth="1" />
        <path d="M-40 760C220 700 400 850 640 780C860 720 1040 860 1260 790C1360 760 1440 820 1500 800" stroke="rgba(231,237,244,0.05)" strokeWidth="1" />
        <path d="M-40 540C160 500 300 600 500 540C720 470 880 620 1100 540C1260 490 1380 560 1500 520" stroke="rgba(26,95,232,0.08)" strokeWidth="1" />
      </svg>
      <img
        src={t}
        alt=""
        className={`absolute -right-[8%] top-[8%] w-[58%] max-w-[720px] select-none ${soft ? 'opacity-[0.04]' : 'opacity-[0.07]'}`}
      />
      <div
        className="absolute inset-0 opacity-[0.055] mix-blend-overlay"
        style={{ backgroundImage: `url(${grain})`, backgroundRepeat: 'repeat' }}
      />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-canvas" />
    </div>
  );
}
