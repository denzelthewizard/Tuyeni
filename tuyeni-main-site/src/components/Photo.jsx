import useParallax from './useParallax.js';
import dusk from '../assets/photo-windhoek-dusk.jpg';
import road from '../assets/photo-road.jpg';
import aerial from '../assets/photo-windhoek-aerial.jpg';
import night from '../assets/photo-windhoek-night.jpg';

/** Licensed photography (Wikimedia Commons), graded to the Tuyeni ink duotone. Credits also in README. */
export const photos = {
  dusk: { src: dusk, alt: 'Windhoek city centre at dusk, seen from above', credit: 'Zairon', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Windhuk_Independence_Memorial_Museum_Blick_auf_Windhuk_bei_Nacht_1.jpg' },
  road: { src: road, alt: 'A long tarred road through open Namibian country', credit: 'Pavel Špindler', licence: 'CC BY 3.0', source: 'https://commons.wikimedia.org/wiki/File:Na_silnici_B1,_oblast_Karas_-_Namibie_-_panoramio.jpg' },
  aerial: { src: aerial, alt: 'Windhoek from the air, with the Khomas hills behind', credit: 'Hp.Baumeler', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Windhoek_Luftaufnahme.jpg' },
  night: { src: night, alt: 'Windhoek lights at night', credit: 'Hp.Baumeler', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Windhoek_at_night.jpg' },
};

export function Credit({ photo, className = '' }) {
  const p = photos[photo];
  return (
    <a href={p.source} target="_blank" rel="noopener noreferrer" className={`text-[10.5px] tracking-[0.04em] text-white/40 transition-colors hover:text-white/70 ${className}`}>
      Photo: {p.credit}, {p.licence}
    </a>
  );
}

/** Full-bleed photo layer with parallax. Place inside a relative, overflow-hidden parent. */
export default function Photo({ photo, className = '', position = 'center', strength = 0.08, eager = true }) {
  const ref = useParallax(strength);
  const p = photos[photo];
  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="false">
      <img
        src={p.src}
        alt={p.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="sync"
        className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover will-change-transform"
        style={{ objectPosition: position, transform: 'translate3d(0, var(--p, 0px), 0)' }}
      />
    </div>
  );
}
