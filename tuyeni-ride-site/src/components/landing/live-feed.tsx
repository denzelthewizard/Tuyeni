import { useEffect, useState } from "react";
import { DESTINATIONS, RIDE_TYPES, quoteFare } from "@/lib/site";

const FEED = [
  { who: "Selma", ride: "Economy", where: "Katutura" },
  { who: "Jonas", ride: "Comfort", where: "Klein Windhoek" },
  { who: "Helena", ride: "XL", where: "Hosea Kutako" },
  { who: "Petrus", ride: "4x4", where: "Brakwater" },
  { who: "Aina", ride: "Business", where: "Maerua Mall" },
  { who: "Tomas", ride: "Sport", where: "Eros" },
] as const;

export function LiveFeed() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % FEED.length), 3200);
    return () => window.clearInterval(id);
  }, []);
  const item = FEED[i] ?? FEED[0];
  return (
    <p className="flex items-center gap-2 text-sm text-muted" aria-live="polite">
      <span className="relative flex size-2 shrink-0" aria-hidden>
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-ok" />
      </span>
      <span>
        {item.who} requested {item.ride}
        <span className="text-faint"> · {item.where}</span>
      </span>
    </p>
  );
}

export function NetworkStrip() {
  return (
    <div className="border-y border-line bg-surface/60">
      <div className="mx-auto flex max-w-6xl gap-8 overflow-hidden px-4 py-3 sm:px-6">
        <Marquee />
      </div>
    </div>
  );
}

function Marquee() {
  const economy = RIDE_TYPES[0];
  const line = [...DESTINATIONS, ...DESTINATIONS].map((d, i) => (
    <span key={d.id + i} className="mx-6 inline-flex items-center gap-2 text-xs text-muted">
      <span className="size-1 rounded-full bg-accent" />
      {d.name}
      <span className="text-faint">{d.area}</span>
      <span className="tabular-nums text-fg">from N${quoteFare(economy, d.km, d.mins)}</span>
    </span>
  ));
  return (
    <div className="flex min-w-full animate-[marquee_28s_linear_infinite] whitespace-nowrap">
      {line}
    </div>
  );
}

export function HeroClock() {
  const [label, setLabel] = useState("Windhoek · live");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const t = d.toLocaleTimeString("en-NA", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Africa/Windhoek",
      });
      setLabel(`Windhoek · ${t}`);
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);
  return <span>{label}</span>;
}
