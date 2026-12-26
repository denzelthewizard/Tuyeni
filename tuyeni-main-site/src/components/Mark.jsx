import t from '../assets/t-mark.png';

export default function Mark({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img src={t} alt="" width="34" height="27" className={`h-[27px] w-auto ${light ? 'brightness-0 invert' : ''}`} />
      <span className={`text-[22px] leading-none tracking-[-0.03em] ${light ? 'text-white' : 'text-navy'}`} style={{ fontStretch: '114%', fontWeight: 720 }}>Tuyeni</span>
    </span>
  );
}
