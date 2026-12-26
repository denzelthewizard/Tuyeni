import { useState } from 'react';

const RATE = 14; // litres an hour, for the sample machine
const TOL = 0.05;
const fmt = (n) => Math.round(n).toLocaleString('en-ZA').replace(/[\u00A0,]/g, ' ');

/** A working version of the first check our systems make: does the fuel match the hours? */
export default function FuelCheck() {
  const [drawn, setDrawn] = useState(620);
  const [hours, setHours] = useState(40);
  const explained = hours * RATE;
  const gap = drawn - explained;
  const over = gap > explained * TOL;
  const under = gap < -explained * TOL;
  const max = Math.max(drawn, explained, 1);
  const say = over
    ? [`${fmt(gap)} litres nobody can explain`, 'This goes to the top of the owner’s list, with the machine, the day and the person who signed for it.']
    : under
      ? [`${fmt(-gap)} litres fewer than the hours need`, 'Either a fill was never recorded or the hour meter is wrong. The owner is asked to check which.']
      : ['The two records agree', 'Nothing to chase. It stays off the owner’s list.'];
  return (
    <div className="grid overflow-hidden rounded-[6px] bg-wash lg:grid-cols-2">
      <div className="p-6 sm:p-10">
        <label htmlFor="fc-drawn" className="flex items-baseline justify-between gap-4 text-navy">
          <span className="font-semibold">Fuel drawn this week</span><span className="tnum t3">{fmt(drawn)} L</span>
        </label>
        <input id="fc-drawn" type="range" min="0" max="1000" step="10" value={drawn} style={{ '--v': `${drawn / 10}%` }} onChange={(e) => setDrawn(+e.target.value)} className="mt-3" />
        <label htmlFor="fc-hours" className="mt-8 flex items-baseline justify-between gap-4 text-navy">
          <span className="font-semibold">Hours on the machine’s meter</span><span className="tnum t3">{hours} h</span>
        </label>
        <input id="fc-hours" type="range" min="0" max="70" value={hours} style={{ '--v': `${hours / 0.7}%` }} onChange={(e) => setHours(+e.target.value)} className="mt-3" />
        <p className="small mt-8">Sample excavator using {RATE} litres an hour.</p>
      </div>
      <div className={`flex flex-col justify-between p-6 text-white transition-colors duration-300 sm:p-10 ${over || under ? 'bg-ember' : 'bg-ok'}`}>
        <div className="space-y-4 text-[16px]" aria-hidden="true">
          {[['Drawn', drawn], ['Explained by the hours', explained]].map(([n, v]) => (
            <div key={n}>
              <div className="flex justify-between"><span>{n}</span><span className="tnum font-semibold">{fmt(v)} L</span></div>
              <div className="mt-1.5 h-3 overflow-hidden rounded-[3px] bg-white/25"><div className="h-full rounded-[3px] bg-white transition-[width] duration-200" style={{ width: `${(v / max) * 100}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="mt-12" aria-live="polite">
          <p className="title text-[30px] !text-white sm:text-[38px]">{say[0]}</p>
          <p className="mt-4 max-w-[44ch] text-[17px] text-white">{say[1]}</p>
        </div>
      </div>
    </div>
  );
}
