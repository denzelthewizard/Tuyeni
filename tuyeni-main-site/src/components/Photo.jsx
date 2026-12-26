import road1 from '../assets/road-1000.webp';
import road2 from '../assets/road-2000.webp';
import aerial1 from '../assets/aerial-1000.webp';
import aerial2 from '../assets/aerial-2000.webp';

/** Licensed photography (Wikimedia Commons), graded to the Tuyeni blues. Credits: data-* attributes here, index.html, README. */
const photos = {
  road: { s: road1, l: road2, w: 2000, h: 1324, alt: 'A long tarred road through open Namibian country', credit: 'Pavel Špindler', licence: 'CC BY 3.0', source: 'https://commons.wikimedia.org/wiki/File:Na_silnici_B1,_oblast_Karas_-_Namibie_-_panoramio.jpg' },
  aerial: { s: aerial1, l: aerial2, w: 2000, h: 1365, alt: 'Windhoek from the air, with the Khomas hills behind', credit: 'Hp.Baumeler', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Windhoek_Luftaufnahme.jpg' },
};

export default function Photo({ photo, className = '', position = 'center', sizes = '100vw', eager = false }) {
  const p = photos[photo];
  return (
    <img
      src={p.s} srcSet={`${p.s} 1000w, ${p.l} 2000w`} sizes={sizes} width={p.w} height={p.h} alt={p.alt}
      loading={eager ? 'eager' : 'lazy'} className={`object-cover ${className}`} style={{ objectPosition: position }}
      data-credit={p.credit} data-licence={p.licence} data-source={p.source}
    />
  );
}
