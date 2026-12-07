import { useState } from "react";
import { CITIES, RIDE_TYPES } from "@/lib/site";
import { cn } from "@/lib/utils";

export function EarningsLab() {
  const [hours, setHours] = useState(25);
  const [city, setCity] = useState<(typeof CITIES)[number]["name"]>("Windhoek");
  const [mix, setMix] = useState<(typeof RIDE_TYPES)[number]["id"]>("economy");
  const ride = RIDE_TYPES.find((r) => r.id === mix) ?? RIDE_TYPES[0];
  const cityMult = city === "Windhoek" ? 1 : city === "Walvis Bay" || city === "Swakopmund" ? 0.92 : 0.84;
  const weekly = Math.round(hours * ride.hour * cityMult);

  return (
    <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
      <p className="text-xs uppercase tracking-widest text-faint">Earnings estimate</p>
      <p className="mt-2 font-display text-3xl tabular-nums">
        N${weekly.toLocaleString("en-NA")}
        <span className="ml-2 text-base font-normal text-muted">/ week</span>
      </p>
      <label className="mt-6 block text-xs text-muted" htmlFor="hours">
        Hours on the road · {hours}h
      </label>
      <input
        id="hours"
        type="range"
        min={8}
        max={50}
        value={hours}
        onChange={(e) => setHours(Number(e.target.value))}
        className="mt-2 w-full accent-accent"
        suppressHydrationWarning
      />
      <div className="mt-4 flex flex-wrap gap-2">
        {RIDE_TYPES.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setMix(r.id)}
            className={cn(
              "rounded-full border px-3 py-1 text-sm",
              mix === r.id ? "border-accent text-fg" : "border-line text-muted",
            )}
          >
            {r.name}
          </button>
        ))}
      </div>
      <label className="mt-4 block text-xs text-muted" htmlFor="earn-city">
        City
      </label>
      <select
        id="earn-city"
        value={city}
        onChange={(e) => setCity(e.target.value as typeof city)}
        className="mt-1.5 h-11 w-full rounded-lg border border-line bg-bg px-3 text-sm"
      >
        {CITIES.map((c) => (
          <option key={c.name}>{c.name}</option>
        ))}
      </select>
      <p className="mt-3 text-xs text-faint">
        Illustrative net on {ride.name} after platform fee. 4x4 pays more per hour because the
        vehicle costs more to run. Actual earnings vary by hours, demand, and city.
      </p>
    </div>
  );
}
