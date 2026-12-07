// Content ported from the Grok-built ride site (src/lib/site.ts), shown as that site presents it.
import go from '../assets/ride/ride-go.webp';
import comfort from '../assets/ride/ride-comfort.webp';
import sport from '../assets/ride/ride-sport.webp';
import x4 from '../assets/ride/ride-4x4.webp';
import xl from '../assets/ride/ride-xl.webp';
import elite from '../assets/ride/ride-elite.webp';
import business from '../assets/ride/ride-business.webp';

const img = { go, comfort, sport, x4, xl, elite, business };

export const money = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(2));
export const rateLine = (r) => `N$${money(r.base)} + N$${money(r.perKm)}/km + N$${money(r.perMin)}/min`;

export const CITIES = [
 {
  "name": "Windhoek",
  "region": "Khomas",
  "x": 263.1,
  "y": 337,
  "label": "start",
  "dx": 10,
  "dy": 4,
  "alwaysLabel": true
 },
 {
  "name": "Walvis Bay",
  "region": "Erongo",
  "x": 157.8,
  "y": 357.8,
  "label": "end",
  "dx": -10,
  "dy": 12,
  "alwaysLabel": true
 },
 {
  "name": "Swakopmund",
  "region": "Erongo",
  "x": 158.7,
  "y": 343.2,
  "label": "end",
  "dx": -10,
  "dy": -6,
  "alwaysLabel": true
 },
 {
  "name": "Oshakati",
  "region": "Oshana",
  "x": 207.1,
  "y": 87.5,
  "label": "end",
  "dx": -10,
  "dy": 4,
  "alwaysLabel": true
 },
 {
  "name": "Ongwediva",
  "region": "Oshana",
  "x": 209.8,
  "y": 87.1,
  "label": "start",
  "dx": 12,
  "dy": -10,
  "alwaysLabel": false
 },
 {
  "name": "Ondangwa",
  "region": "Oshana",
  "x": 217.2,
  "y": 94.2,
  "label": "start",
  "dx": 12,
  "dy": 14,
  "alwaysLabel": false
 },
 {
  "name": "Rundu",
  "region": "Kavango East",
  "x": 374.2,
  "y": 94.7,
  "label": "start",
  "dx": 10,
  "dy": 4,
  "alwaysLabel": true
 },
 {
  "name": "Keetmanshoop",
  "region": "ǁKaras",
  "x": 307,
  "y": 547.3,
  "label": "start",
  "dx": 10,
  "dy": 4,
  "alwaysLabel": true
 }
];

export const RIDE_TYPES = [
 {
  "id": "economy",
  "name": "Economy",
  "kicker": "Everyday",
  "seats": 4,
  "base": 10,
  "perKm": 6.5,
  "perMin": 0.75,
  "min": 30,
  "image": img.go,
  "imageAlt": "A white Demio and a white Note on a Windhoek residential street",
  "description": "A Mazda Demio or a Nissan Note. Same fare, either car. A Polo Vivo sits here too. A proper Polo does not."
 },
 {
  "id": "comfort",
  "name": "Comfort",
  "kicker": "Quieter",
  "seats": 4,
  "base": 15,
  "perKm": 9,
  "perMin": 1,
  "min": 45,
  "image": img.comfort,
  "imageAlt": "A white Polo in a Windhoek parking lot",
  "description": "A Polo. Newer than a Demio, quieter, still a small hatch. This is not a Golf."
 },
 {
  "id": "sport",
  "name": "Sport",
  "kicker": "Golf",
  "seats": 4,
  "base": 20,
  "perKm": 12,
  "perMin": 1.4,
  "min": 60,
  "image": img.sport,
  "imageAlt": "A white Golf on a side street in Swakopmund",
  "description": "A Golf. It sits above a Polo, so it is not Comfort. A GTI uses this same fare. A tired Golf from 2018 or older is graded down to Comfort at signup."
 },
 {
  "id": "suv",
  "name": "4x4",
  "kicker": "Gravel",
  "seats": 4,
  "base": 28,
  "perKm": 16,
  "perMin": 1.8,
  "min": 70,
  "image": img.x4,
  "imageAlt": "A white double-cab bakkie on a gravel road outside Windhoek",
  "description": "Double-cab bakkies for gravel and the long road out of town. They drink fuel. A Prado is not a 4x4 here — its year puts it in XL or Elite."
 },
 {
  "id": "xl",
  "name": "XL",
  "kicker": "Up to 7",
  "seats": 7,
  "base": 22,
  "perKm": 13,
  "perMin": 1.6,
  "min": 85,
  "image": img.xl,
  "imageAlt": "A white early-2000s Prado on a Katutura street",
  "description": "An older 7-seater. A 2007 Prado belongs here, and so does any 7-seater from 2018 or earlier. The class is fixed on that car at signup. A new Prado is not XL."
 },
 {
  "id": "elite",
  "name": "Elite",
  "kicker": "Arrival",
  "seats": 5,
  "base": 40,
  "perKm": 20,
  "perMin": 2.4,
  "min": 120,
  "image": img.elite,
  "imageAlt": "A white Grand Cherokee WK2 on a Klein Windhoek street",
  "description": "A Grand Cherokee WK2, the 2011–2021 body, not the newer Jeep. A new Prado qualifies too. Same fare. A GLE is Business, not Elite. The car is graded once at signup."
 },
 {
  "id": "business",
  "name": "Business",
  "kicker": "Receipt",
  "seats": 5,
  "base": 55,
  "perKm": 25,
  "perMin": 3,
  "min": 150,
  "image": img.business,
  "imageAlt": "A white GLE SUV on a Windhoek street, Christuskirche in the distance",
  "description": "A 2021 Mercedes-Benz GLE 450d. Not an AMG. Quiet, on time, and a receipt at the end. For the client, the meeting, or the flight. Highest floor on the app."
 }
];

export const STEPS = [
 {
  "n": "01",
  "title": "Request a ride",
  "body": "Open the app and enter your destination. Confirm your pickup and choose a class, from Economy to Business."
 },
 {
  "n": "02",
  "title": "Get matched",
  "body": "A nearby driver accepts. See their details, plate, and track their arrival in real time."
 },
 {
  "n": "03",
  "title": "Enjoy the trip",
  "body": "Sit back. We handle the navigation. Pay cash at the end, or use in-app payment."
 }
];

export const WHY = [
 {
  "title": "Fast & on time",
  "body": "An efficient local driver network and live tracking so you actually leave when you meant to."
 },
 {
  "title": "Safety first",
  "body": "Verified drivers, vehicle inspections, trip sharing, and 24/7 support on every journey."
 },
 {
  "title": "Upfront fares",
  "body": "Know the price before you confirm. Base fare, distance, and time — no hidden charges."
 },
 {
  "title": "Cash or in-app",
  "body": "Pay the driver in cash, or use in-app options. Built for how Namibia actually rides."
 },
 {
  "title": "24/7 support",
  "body": "A Namibian team on the other end. Real people who know the roads you travel."
 },
 {
  "title": "Share your trip",
  "body": "Send live status to someone you trust. They follow the route until you arrive."
 }
];

export const DRIVER_PERKS = [
 {
  "title": "Flexible hours",
  "body": "Be your own boss. Drive when you want, where you want, and earn on your terms."
 },
 {
  "title": "Reliable earnings",
  "body": "Transparent fares. Know what you made after every trip. Paid weekly."
 },
 {
  "title": "Local support",
  "body": "A Namibian team in Windhoek. Real support from people who know these roads."
 }
];

export const FAQS = [
 {
  "q": "How do I request a ride?",
  "a": "Open the Tuyeni app, enter your destination in the “Where to?” box, confirm your pickup location, and select your ride option. Then tap Confirm."
 },
 {
  "q": "Is Tuyeni available in my city?",
  "a": "We are launching nationwide, starting in Windhoek, Walvis Bay, Swakopmund, Keetmanshoop, Oshakati, Rundu, Ondangwa, and Ongwediva. Check the app to see if we are live near you."
 },
 {
  "q": "How is the fare calculated?",
  "a": "Fares are a base, a per-kilometre rate, and a per-minute rate, with a minimum so a short trip is still worth the driver’s trip to you. Economy in Windhoek is N$10 + N$6.50/km + N$0.75/min, minimum N$30. Comfort, Sport, 4x4, XL, Elite, and Business each have their own rates. 4x4 is priced highest among the everyday cars because bakkies cost more to run. You see the fare before you confirm."
 },
 {
  "q": "Can I pay with cash?",
  "a": "Yes. Cash is accepted at the end of the trip. We are building toward a fully cashless option for safety and convenience, and other in-app payment methods are also available."
 },
 {
  "q": "How do you ensure passenger safety?",
  "a": "Every driver goes through a mandatory background check and vehicle inspection. Share your trip in real time with someone you trust, and reach 24/7 support from the app."
 }
];

