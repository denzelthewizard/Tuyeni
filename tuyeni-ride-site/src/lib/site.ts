export const COMPANY = {
  name: "Tuyeni",
  legalName: "Tuyeni Technologies CC",
  tagline: "Your journey, reimagined.",
  description:
    "Namibia’s homegrown e-hailing platform. Request a ride, see the fare, track your driver.",
  address: "116 Andimba Toivo Ya Toivo Street, Windhoek, Namibia",
  email: "info@tuyeni.com",
  driversEmail: "drivers@tuyeni.com",
  privacyEmail: "denzel@tuyeni.app",
  phone: "+264 81 741 3507",
  phoneHref: "tel:+264817413507",
  mapsEmbed:
    "https://maps.google.com/maps?q=116%20Andimba%20Toivo%20Ya%20Toivo%20Street%2C%20Windhoek%2C%20Namibia&t=&z=16&ie=UTF8&iwloc=&output=embed",
  legalUpdated: "August 12, 2025",
} as const;

export const NAV = [
  { label: "Try a ride", href: "/#play" },
  { label: "Rides", href: "/#rides" },
  { label: "Cities", href: "/#cities" },
  { label: "Drive", href: "/drive" },
  { label: "FAQ", href: "/faq" },
] as const;

export const CITIES = [
  {
    name: "Windhoek",
    region: "Khomas",
    status: "Live" as const,
    x: 263.1,
    y: 337.0,
    cars: 42,
    eta: 3,
    label: "start" as const,
    dx: 10,
    dy: 4,
    alwaysLabel: true,
  },
  {
    name: "Walvis Bay",
    region: "Erongo",
    status: "Live" as const,
    x: 157.8,
    y: 357.8,
    cars: 14,
    eta: 5,
    label: "end" as const,
    dx: -10,
    dy: 12,
    alwaysLabel: true,
  },
  {
    name: "Swakopmund",
    region: "Erongo",
    status: "Live" as const,
    x: 158.7,
    y: 343.2,
    cars: 11,
    eta: 6,
    label: "end" as const,
    dx: -10,
    dy: -6,
    alwaysLabel: true,
  },
  {
    name: "Oshakati",
    region: "Oshana",
    status: "Live" as const,
    x: 207.1,
    y: 87.5,
    cars: 18,
    eta: 4,
    label: "end" as const,
    dx: -10,
    dy: 4,
    alwaysLabel: true,
  },
  {
    name: "Ongwediva",
    region: "Oshana",
    status: "Live" as const,
    x: 209.8,
    y: 87.1,
    cars: 9,
    eta: 5,
    label: "start" as const,
    dx: 12,
    dy: -10,
    alwaysLabel: false,
  },
  {
    name: "Ondangwa",
    region: "Oshana",
    status: "Live" as const,
    x: 217.2,
    y: 94.2,
    cars: 8,
    eta: 6,
    label: "start" as const,
    dx: 12,
    dy: 14,
    alwaysLabel: false,
  },
  {
    name: "Rundu",
    region: "Kavango East",
    status: "Live" as const,
    x: 374.2,
    y: 94.7,
    cars: 7,
    eta: 7,
    label: "start" as const,
    dx: 10,
    dy: 4,
    alwaysLabel: true,
  },
  {
    name: "Keetmanshoop",
    region: "ǁKaras",
    status: "Live" as const,
    x: 307.0,
    y: 547.3,
    cars: 6,
    eta: 8,
    label: "start" as const,
    dx: 10,
    dy: 4,
    alwaysLabel: true,
  },
] as const;

export const RIDE_TYPES = [
  {
    id: "economy",
    name: "Economy",
    kicker: "Everyday",
    seats: 4,
    base: 10,
    perKm: 6.5,
    perMin: 0.75,
    min: 30,
    hour: 78,
    image: "/ride-go.jpg",
    imageAlt: "A white Demio and a white Note on a Windhoek residential street",
    description:
      "A Mazda Demio or a Nissan Note. Same fare, either car. A Polo Vivo sits here too. A proper Polo does not.",
  },
  {
    id: "comfort",
    name: "Comfort",
    kicker: "Quieter",
    seats: 4,
    base: 15,
    perKm: 9,
    perMin: 1,
    min: 45,
    hour: 108,
    image: "/ride-comfort.jpg",
    imageAlt: "A white Polo in a Windhoek parking lot",
    description:
      "A Polo. Newer than a Demio, quieter, still a small hatch. This is not a Golf.",
  },
  {
    id: "sport",
    name: "Sport",
    kicker: "Golf",
    seats: 4,
    base: 20,
    perKm: 12,
    perMin: 1.4,
    min: 60,
    hour: 145,
    image: "/ride-sport.jpg",
    imageAlt: "A white Golf on a side street in Swakopmund",
    description:
      "A Golf. It sits above a Polo, so it is not Comfort. A GTI uses this same fare. A tired Golf from 2018 or older is graded down to Comfort at signup.",
  },
  {
    id: "suv",
    name: "4x4",
    kicker: "Gravel",
    seats: 4,
    base: 28,
    perKm: 16,
    perMin: 1.8,
    min: 70,
    hour: 175,
    image: "/ride-4x4.jpg",
    imageAlt: "A white double-cab bakkie on a gravel road outside Windhoek",
    description:
      "Double-cab bakkies for gravel and the long road out of town. They drink fuel. A Prado is not a 4x4 here — its year puts it in XL or Elite.",
  },
  {
    id: "xl",
    name: "XL",
    kicker: "Up to 7",
    seats: 7,
    base: 22,
    perKm: 13,
    perMin: 1.6,
    min: 85,
    hour: 150,
    image: "/ride-xl.jpg",
    imageAlt: "A white early-2000s Prado on a Katutura street",
    description:
      "An older 7-seater. A 2007 Prado belongs here, and so does any 7-seater from 2018 or earlier. The class is fixed on that car at signup. A new Prado is not XL.",
  },
  {
    id: "elite",
    name: "Elite",
    kicker: "Arrival",
    seats: 5,
    base: 40,
    perKm: 20,
    perMin: 2.4,
    min: 120,
    hour: 220,
    image: "/ride-elite.jpg",
    imageAlt: "A white Grand Cherokee WK2 on a Klein Windhoek street",
    description:
      "A Grand Cherokee WK2, the 2011–2021 body, not the newer Jeep. A new Prado qualifies too. Same fare. A GLE is Business, not Elite. The car is graded once at signup.",
  },
  {
    id: "business",
    name: "Business",
    kicker: "Receipt",
    seats: 5,
    base: 55,
    perKm: 25,
    perMin: 3,
    min: 150,
    hour: 270,
    image: "/ride-business.jpg",
    imageAlt: "A white GLE SUV on a Windhoek street, Christuskirche in the distance",
    description:
      "A 2021 Mercedes-Benz GLE 450d. Not an AMG. Quiet, on time, and a receipt at the end. For the client, the meeting, or the flight. Highest floor on the app.",
  },
] as const;

export function money(amount: number) {
  return Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
}

export function rateLine(ride: (typeof RIDE_TYPES)[number]) {
  return `N$${money(ride.base)} + N$${money(ride.perKm)}/km + N$${money(ride.perMin)}/min`;
}

/** Upfront fare. Minimum applies before demand, then the result is rounded. */
export function quoteFare(
  ride: (typeof RIDE_TYPES)[number],
  km: number,
  mins: number,
  mult = 1,
) {
  const raw = ride.base + ride.perKm * km + ride.perMin * mins;
  return Math.round(Math.max(ride.min, raw) * mult);
}

export const STEPS = [
  {
    n: "01",
    title: "Request a ride",
    body: "Open the app and enter your destination. Confirm your pickup and choose a class, from Economy to Business.",
  },
  {
    n: "02",
    title: "Get matched",
    body: "A nearby driver accepts. See their details, plate, and track their arrival in real time.",
  },
  {
    n: "03",
    title: "Enjoy the trip",
    body: "Sit back. We handle the navigation. Pay cash at the end, or use in-app payment.",
  },
] as const;

export const WHY = [
  {
    title: "Fast & on time",
    body: "An efficient local driver network and live tracking so you actually leave when you meant to.",
  },
  {
    title: "Safety first",
    body: "Verified drivers, vehicle inspections, trip sharing, and 24/7 support on every journey.",
  },
  {
    title: "Upfront fares",
    body: "Know the price before you confirm. Base fare, distance, and time — no hidden charges.",
  },
  {
    title: "Cash or in-app",
    body: "Pay the driver in cash, or use in-app options. Built for how Namibia actually rides.",
  },
  {
    title: "24/7 support",
    body: "A Namibian team on the other end. Real people who know the roads you travel.",
  },
  {
    title: "Share your trip",
    body: "Send live status to someone you trust. They follow the route until you arrive.",
  },
] as const;

export const DRIVER_PERKS = [
  {
    title: "Flexible hours",
    body: "Be your own boss. Drive when you want, where you want, and earn on your terms.",
  },
  {
    title: "Reliable earnings",
    body: "Transparent fares. Know what you made after every trip. Paid weekly.",
  },
  {
    title: "Local support",
    body: "A Namibian team in Windhoek. Real support from people who know these roads.",
  },
] as const;

export const DESTINATIONS = [
  { id: "grove", name: "Grove Mall", area: "Kleine Kuppe", km: 8, mins: 12, x: 58, y: 84 },
  { id: "maerua", name: "Maerua Mall", area: "Windhoek Central", km: 2.4, mins: 9, x: 46, y: 40 },
  { id: "airport", name: "Hosea Kutako", area: "International Airport", km: 45, mins: 42, x: 112, y: 38 },
  { id: "katutura", name: "Katutura Hospital", area: "Katutura", km: 7, mins: 14, x: 24, y: 24 },
  { id: "unam", name: "UNAM Main Campus", area: "Pionierspark", km: 6, mins: 13, x: 36, y: 74 },
  { id: "eros", name: "Eros Airport", area: "Eros", km: 5.5, mins: 16, x: 66, y: 18 },
] as const;

export const PICKUPS = [
  { id: "indep", name: "Independence Ave", area: "CBD", x: 48, y: 46, extraKm: 0, extraMin: 0 },
  { id: "wernhil", name: "Wernhil Park", area: "CBD", x: 47, y: 54, extraKm: 0.8, extraMin: 2 },
  { id: "ausspann", name: "Ausspannplatz", area: "Central", x: 52, y: 62, extraKm: 1.2, extraMin: 3 },
  { id: "klein", name: "Klein Windhoek", area: "East", x: 72, y: 44, extraKm: 3.4, extraMin: 6 },
] as const;

export const DEMAND = [
  { id: "now", label: "Now", hint: "Standard", mult: 1 },
  { id: "peak", label: "Peak", hint: "07:00–09:00", mult: 1.28 },
  { id: "late", label: "Late", hint: "After 22:00", mult: 1.16 },
] as const;

export const DRIVERS = [
  { name: "Petrus N.", plate: "N 12345 W", car: "Toyota Corolla · White", rating: "4.97" },
  { name: "Lavinia S.", plate: "N 88721 W", car: "VW Polo · Silver", rating: "4.94" },
  { name: "Tomas H.", plate: "N 44109 W", car: "Hyundai i20 · Grey", rating: "4.99" },
] as const;

export const FAQS = [
  {
    q: "How do I request a ride?",
    a: 'Open the Tuyeni app, enter your destination in the “Where to?” box, confirm your pickup location, and select your ride option. Then tap Confirm.',
  },
  {
    q: "Is Tuyeni available in my city?",
    a: "We are launching nationwide, starting in Windhoek, Walvis Bay, Swakopmund, Keetmanshoop, Oshakati, Rundu, Ondangwa, and Ongwediva. Check the app to see if we are live near you.",
  },
  {
    q: "How is the fare calculated?",
    a: "Fares are a base, a per-kilometre rate, and a per-minute rate, with a minimum so a short trip is still worth the driver’s trip to you. Economy in Windhoek is N$10 + N$6.50/km + N$0.75/min, minimum N$30. Comfort, Sport, 4x4, XL, Elite, and Business each have their own rates. 4x4 is priced highest among the everyday cars because bakkies cost more to run. You see the fare before you confirm.",
  },
  {
    q: "Can I pay with cash?",
    a: "Yes. Cash is accepted at the end of the trip. We are building toward a fully cashless option for safety and convenience, and other in-app payment methods are also available.",
  },
  {
    q: "How do you ensure passenger safety?",
    a: "Every driver goes through a mandatory background check and vehicle inspection. Share your trip in real time with someone you trust, and reach 24/7 support from the app.",
  },
] as const;
