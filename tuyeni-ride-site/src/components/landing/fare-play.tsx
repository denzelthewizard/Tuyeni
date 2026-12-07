import { useMemo, useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { DEMAND, DESTINATIONS, PICKUPS, RIDE_TYPES, quoteFare, rateLine } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useInView } from "./hooks";

type RideId = (typeof RIDE_TYPES)[number]["id"];
type Dest = (typeof DESTINATIONS)[number];
type Pickup = (typeof PICKUPS)[number];
type Demand = (typeof DEMAND)[number];

export function FarePlay() {
  const { ref, inView } = useInView<HTMLElement>();
  const [pickup, setPickup] = useState<Pickup>(PICKUPS[0]!);
  const [dest, setDest] = useState<Dest>(DESTINATIONS[0]!);
  const [ride, setRide] = useState<RideId>("economy");
  const [demand, setDemand] = useState<Demand>(DEMAND[0]!);

  const km = dest.km + pickup.extraKm;
  const baseMins = dest.mins + pickup.extraMin;
  const mins = Math.max(4, Math.round(baseMins * (demand.id === "peak" ? 1.2 : 1)));
  const selected = RIDE_TYPES.find((r) => r.id === ride) ?? RIDE_TYPES[0];
  const fare = quoteFare(selected, km, baseMins, demand.mult);

  return (
    <section
      id="play"
      ref={ref}
      className={cn(
        "scroll-mt-20 border-t border-line py-20 sm:py-28 transition-opacity duration-500",
        inView ? "opacity-100" : "opacity-0",
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">Live estimate</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Price a ride across Windhoek.
        </h2>
        <p className="mt-3 max-w-xl text-base text-muted">
          Pick a pickup, a drop-off, and a time of day. Fares update instantly — the same
          math the app uses.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
            <Field label="Pickup">
              <ChipRow>
                {PICKUPS.map((p) => (
                  <Chip key={p.id} active={pickup.id === p.id} onClick={() => setPickup(p)}>
                    {p.name}
                  </Chip>
                ))}
              </ChipRow>
            </Field>
            <Field label="Drop-off" className="mt-5">
              <ChipRow>
                {DESTINATIONS.map((d) => (
                  <Chip key={d.id} active={dest.id === d.id} onClick={() => setDest(d)}>
                    {d.name}
                  </Chip>
                ))}
              </ChipRow>
            </Field>
            <Field label="When" className="mt-5">
              <ChipRow>
                {DEMAND.map((d) => (
                  <Chip key={d.id} active={demand.id === d.id} onClick={() => setDemand(d)}>
                    {d.label}
                    <span className="ml-1.5 text-faint">{d.hint}</span>
                  </Chip>
                ))}
              </ChipRow>
            </Field>
            <Field label="Ride" className="mt-5">
              <div className="grid gap-2 sm:grid-cols-2">
                {RIDE_TYPES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRide(r.id)}
                    className={cn(
                      "rounded-lg border px-3 py-3 text-left transition-colors duration-150",
                      ride === r.id
                        ? "border-accent bg-elevated"
                        : "border-line bg-bg hover:border-line-strong",
                    )}
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium">{r.name}</span>
                      <span className="font-display text-lg tabular-nums">
                        N${quoteFare(r, km, baseMins, demand.mult)}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs text-muted">
                      {r.kicker} · {r.seats} seats · min N${r.min}
                    </span>
                  </button>
                ))}
              </div>
            </Field>
          </div>

          <div className="flex flex-col gap-4">
            <WindhoekMap pickup={pickup} dest={dest} />
            <div className="grid grid-cols-3 gap-3">
              <Meter label="Fare" value={`N$${fare}`} />
              <Meter label="ETA" value={`${mins} min`} />
              <Meter label="Demand" value={demand.label} />
            </div>
            <p className="text-xs text-faint">
              {selected.name}: {rateLine(selected)}. Minimum N${selected.min}, then{" "}
              {demand.id === "now" ? "no demand uplift" : `${Math.round((demand.mult - 1) * 100)}% ${demand.label.toLowerCase()}`}.{" "}
              {km.toFixed(1)} km from {pickup.name} to {dest.name}. Cash and in-app both accepted.
              The app locks this before you confirm.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="mb-2 text-xs uppercase tracking-widest text-faint">{label}</p>
      {children}
    </div>
  );
}

function ChipRow({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap gap-2">{children}</div>;
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1.5 text-sm transition-colors duration-150",
        active ? "border-accent bg-elevated text-fg" : "border-line text-muted hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}

function Meter({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-surface px-3 py-3">
      <p className="text-xs uppercase tracking-widest text-faint">{label}</p>
      <p className="mt-1 font-display text-lg tabular-nums">{value}</p>
    </div>
  );
}

function WindhoekMap({ pickup, dest }: { pickup: Pickup; dest: Dest }) {
  const d = useMemo(() => roadPath(pickup, dest), [pickup, dest]);
  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-bg">
      <svg viewBox="0 0 120 100" className="h-72 w-full sm:h-80" role="img" aria-label="Map of Windhoek">
        <rect width="120" height="100" fill="#071018" />
        <path d="M0 86 C 20 82, 40 90, 60 84 S 100 90, 120 82 L 120 100 L 0 100 Z" fill="#10202c" />
        <path d="M8 18 L 38 14 L 42 36 L 16 40 Z" fill="#122433" />
        <path d="M10 40 L 34 36 L 36 58 L 12 62 Z" fill="#101e2a" />
        <path d="M40 34 L 58 32 L 60 60 L 42 64 Z" fill="#163044" />
        <path d="M58 32 L 82 30 L 84 56 L 60 58 Z" fill="#122433" />
        <path d="M50 12 L 78 10 L 80 28 L 52 30 Z" fill="#122433" />
        <path d="M26 60 L 52 58 L 54 80 L 28 82 Z" fill="#101e2a" />
        <path d="M50 68 L 74 66 L 78 90 L 48 92 Z" fill="#122433" />
        <g fill="none" stroke="#3d5c72" strokeWidth="0.7" strokeLinecap="round">
          <path d="M14 16 C 8 36, 10 58, 22 88" />
          <path d="M48 12 L 48 84" stroke="#6a90a8" strokeWidth="0.9" />
          <path d="M18 58 L 96 46" />
          <path d="M48 46 L 84 42" />
          <path d="M84 42 L 116 38" stroke="#6a90a8" strokeWidth="0.9" />
          <path d="M48 40 L 36 28 L 22 20" />
          <path d="M48 62 L 36 74" />
          <path d="M52 62 L 60 84" />
          <path d="M48 30 L 66 18" />
        </g>
        <g fill="#8ea0b0" fontSize="3.1" fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif">
          <text x="20" y="26">Katutura</text>
          <text x="44" y="48">CBD</text>
          <text x="64" y="44">Klein</text>
          <text x="58" y="18">Eros</text>
          <text x="32" y="72">UNAM</text>
          <text x="54" y="80">Grove</text>
          <text x="86" y="33">B6 east</text>
        </g>
        <text x="6" y="8" fill="#5e6b7c" fontSize="2.6">
          N
        </text>
        <path d={d} fill="none" stroke="#00b4db" strokeWidth="1.15" strokeLinecap="round" />
        <circle r="1.15" fill="#f4f7fb">
          <animateMotion dur="3.6s" repeatCount="indefinite" path={d} />
        </circle>
        <circle cx={pickup.x} cy={pickup.y} r="1.7" fill="#00b4db" />
        <circle cx={dest.x} cy={dest.y} r="1.8" fill="#f4f7fb" />
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-[#071018] px-3 py-2 text-[11px] text-muted">
        <span className="inline-flex items-center gap-1">
          <MapPin className="size-3 text-accent" /> {pickup.name}
        </span>
        <span className="inline-flex items-center gap-1">
          <Navigation className="size-3" /> {dest.name}
        </span>
      </div>
    </div>
  );
}

function roadPath(pickup: Pickup, dest: Dest) {
  const a = `${pickup.x} ${pickup.y}`;
  if (dest.id === "airport") return `M ${a} L 48 46 L 84 42 L ${dest.x} ${dest.y}`;
  if (dest.id === "katutura") return `M ${a} L 48 40 L 36 28 L ${dest.x} ${dest.y}`;
  if (dest.id === "eros") return `M ${a} L 48 32 L ${dest.x} ${dest.y}`;
  if (dest.id === "unam") return `M ${a} L 48 62 L ${dest.x} ${dest.y}`;
  if (dest.id === "grove") return `M ${a} L 52 62 L ${dest.x} ${dest.y}`;
  return `M ${a} L ${dest.x} ${dest.y}`;
}

