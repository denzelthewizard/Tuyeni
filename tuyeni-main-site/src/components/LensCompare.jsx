import { useState } from 'react';
import base1200avif from '../assets/lens-base-1200.avif';
import base2400avif from '../assets/lens-base-2400.avif';
import base1200webp from '../assets/lens-base-1200.webp';
import layer1200avif from '../assets/lens-layer-1200.avif';
import layer2400avif from '../assets/lens-layer-2400.avif';
import layer1200webp from '../assets/lens-layer-1200.webp';

const sizes = '(min-width: 1320px) 1240px, 100vw';
const CREDIT = { 'data-credit': 'Shahir Chundra', 'data-licence': 'CC BY-SA 4.0', 'data-source': 'https://commons.wikimedia.org/wiki/File:Dam_construction.jpg' };

export function LensPicture({ traced = true, className = '', small = false }) {
  return (
    <span className={`block ${className}`}>
      <picture>
        <source type="image/avif" srcSet={small ? base1200avif : `${base1200avif} 1200w, ${base2400avif} 2400w`} sizes={sizes} />
        <img src={base1200webp} width="1200" height="800" loading="lazy" alt="Workers on a construction site" className="absolute inset-0 h-full w-full object-cover" {...CREDIT} />
      </picture>
      {traced && (
        <picture>
          <source type="image/avif" srcSet={layer1200avif} />
          <img src={layer1200webp} width="1200" height="800" loading="lazy" alt="" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
      )}
    </span>
  );
}

/** Drag the cut across the picture: the site as a camera records it on one side, the same site as Lens reads it on the other. */
export default function LensCompare() {
  const [v, setV] = useState(46);
  // The dividing line leans at 12 degrees, so the top sits right of the bottom.
  const lean = 7;
  return (
    <figure>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-navy sm:aspect-[16/9]">
        <LensPicture traced={false} className="[&_img]:object-[86%_50%] sm:[&_img]:object-center" />
        <div className="absolute inset-0" style={{ clipPath: `polygon(${v + lean}% 0, 101% 0, 101% 100%, ${v - lean}% 100%)` }}>
          <picture>
            <source type="image/avif" srcSet={`${layer1200avif} 1200w, ${layer2400avif} 2400w`} sizes={sizes} />
            <img src={layer1200webp} width="1200" height="800" loading="lazy" alt="The same workers, each one outlined and traced by Tuyeni Lens" className="absolute inset-0 h-full w-full object-cover object-[86%_50%] sm:object-center" />
          </picture>
          <div className="absolute inset-0 bg-royal/10" />
        </div>
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1={v + lean} y1="0" x2={v - lean} y2="100" stroke="#fff" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="pointer-events-none absolute left-4 top-4 rounded-[4px] bg-navy/80 px-3 py-1.5 text-[14px] font-semibold text-white">What the camera records</span>
        <span className="pointer-events-none absolute bottom-4 right-4 rounded-[4px] bg-white px-3 py-1.5 text-[14px] font-semibold text-navy">What Lens reads</span>
        <input type="range" min="0" max="100" value={v} onChange={(e) => setV(+e.target.value)} aria-label="Move between the camera picture and the Lens picture"
          className="lens-range absolute inset-0 !h-full opacity-0 [touch-action:pan-y]" />
      </div>
      <figcaption className="small mt-3">Drag across the picture. Illustration of what Lens does; the live demo uses your own camera.</figcaption>
    </figure>
  );
}
