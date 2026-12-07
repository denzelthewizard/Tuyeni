import { useEffect, useRef, useState } from 'react';
import base1200avif from '../assets/lens-base-1200.avif';
import base2400avif from '../assets/lens-base-2400.avif';
import base1200webp from '../assets/lens-base-1200.webp';
import base2400webp from '../assets/lens-base-2400.webp';
import layer1200avif from '../assets/lens-layer-1200.avif';
import layer2400avif from '../assets/lens-layer-2400.avif';
import layer1200webp from '../assets/lens-layer-1200.webp';
import layer2400webp from '../assets/lens-layer-2400.webp';
import full1200 from '../assets/lens-1200.jpg';
import full2400 from '../assets/lens-2400.jpg';

export const LENS_CREDIT = {
  credit: 'Shahir Chundra',
  licence: 'CC BY-SA 4.0',
  source: 'https://commons.wikimedia.org/wiki/File:Dam_construction.jpg',
};

const sizes = '(min-width: 1024px) 60vw, 100vw';

/**
 * Tuyeni Lens picture: a graded site photo with a traced layer on top.
 * The layer is visible by default; when the block is about to scroll in, it wipes in once.
 * Browsers without AVIF/WebP get a single pre-composited JPEG.
 */
export default function LensImage({ className = '' }) {
  const ref = useRef(null);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPlay(true); io.disconnect(); } }, { rootMargin: '0px', threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} className={className}>
      <div className="relative overflow-hidden rounded-[16px] border border-white/10 bg-[#070A12] shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9)]" style={{ aspectRatio: '3 / 2' }}>
        <picture>
          <source type="image/avif" srcSet={`${base1200avif} 1200w, ${base2400avif} 2400w`} sizes={sizes} />
          <source type="image/webp" srcSet={`${base1200webp} 1200w, ${base2400webp} 2400w`} sizes={sizes} />
          <img
            src={full1200}
            srcSet={`${full1200} 1200w, ${full2400} 2400w`}
            sizes={sizes}
            alt="Workers on a construction site, each figure outlined and traced in fine blue lines"
            width="2400"
            height="1600"
            loading="eager"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
        <picture className={`lens-layer ${play ? 'is-playing' : ''}`}>
          <source type="image/avif" srcSet={`${layer1200avif} 1200w, ${layer2400avif} 2400w`} sizes={sizes} />
          <source type="image/webp" srcSet={`${layer1200webp} 1200w, ${layer2400webp} 2400w`} sizes={sizes} />
          {/* Fallback browsers already see the composited JPEG underneath, so this layer is empty for them. */}
          <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
        <div className="pointer-events-none absolute inset-0 rounded-[16px] ring-1 ring-inset ring-white/5" />
      </div>
      <figcaption className="mt-3 flex items-center justify-between text-[10.5px] tracking-[0.04em] text-white/40">
        <span className="hidden sm:inline">Tuyeni Lens. Illustration.</span>
        <a href={LENS_CREDIT.source} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white/70">Photo: {LENS_CREDIT.credit}, {LENS_CREDIT.licence}</a>
      </figcaption>
    </figure>
  );
}
