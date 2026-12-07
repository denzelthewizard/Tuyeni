import t from '../assets/t-mark.png';

export default function Mark({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img src={t} alt="" width="26" height="21" className="h-[21px] w-auto" />
      <span className="font-sans text-[15px] font-bold uppercase leading-none tracking-mark text-white">Tuyeni</span>
    </span>
  );
}
