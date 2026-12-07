import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ChevronRight, MapPin, Navigation, Shield } from "lucide-react";
import { DESTINATIONS, DRIVERS, RIDE_TYPES, quoteFare } from "@/lib/site";
import { cn } from "@/lib/utils";

type Stage = "idle" | "pick" | "quote" | "matching" | "enroute";
type RideId = (typeof RIDE_TYPES)[number]["id"];
type Destination = (typeof DESTINATIONS)[number];

export function PhoneDemo() {
  const [stage, setStage] = useState<Stage>("idle");
  const [dest, setDest] = useState<Destination | null>(null);
  const [ride, setRide] = useState<RideId>("economy");
  const [driverIndex, setDriverIndex] = useState(0);
  const [clock, setClock] = useState("09:41");

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setClock(
        d.toLocaleTimeString("en-NA", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Africa/Windhoek",
        }),
      );
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  const driver = DRIVERS[driverIndex] ?? DRIVERS[0];
  const fare = dest
    ? quoteFare(RIDE_TYPES.find((r) => r.id === ride) ?? RIDE_TYPES[0], dest.km, dest.mins)
    : 0;

  function choose(d: Destination) {
    setDest(d);
    setStage("quote");
  }

  function confirm() {
    setStage("matching");
    window.setTimeout(() => {
      setDriverIndex(Math.floor(Math.random() * DRIVERS.length));
      setStage("enroute");
    }, 1400);
  }

  function reset() {
    setStage("idle");
    setDest(null);
    setRide("economy");
  }

  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]">
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-accent/20 blur-3xl" />
      <div className="rounded-[2.15rem] border border-line-strong bg-elevated p-2.5 shadow-soft">
        <div className="relative overflow-hidden rounded-[1.7rem] bg-bg">
          <div className="flex items-center justify-between px-5 pb-1 pt-3 text-[10px] font-medium text-muted">
            <span className="tabular-nums">{clock}</span>
            <span className="h-4 w-20 rounded-full bg-elevated" />
            <span className="tabular-nums">5G</span>
          </div>
          <div className="relative h-[520px]">
            <MapStage moving={stage === "enroute" || stage === "matching"} dest={dest} />
            <Sheet show={stage === "idle"}>
              <IdleSheet onSearch={() => setStage("pick")} />
            </Sheet>
            <Sheet show={stage === "pick"}>
              <PickSheet onBack={() => setStage("idle")} onChoose={choose} />
            </Sheet>
            <Sheet show={stage === "quote" && !!dest}>
              {dest ? (
                <QuoteSheet
                  dest={dest}
                  ride={ride}
                  onRide={setRide}
                  onBack={() => setStage("pick")}
                  onConfirm={confirm}
                />
              ) : null}
            </Sheet>
            <Sheet show={stage === "matching" && !!dest}>
              {dest ? <MatchingSheet dest={dest} /> : null}
            </Sheet>
            <Sheet show={stage === "enroute" && !!dest && !!driver}>
              {dest && driver ? (
                <EnrouteSheet dest={dest} fare={fare} driver={driver} onDone={reset} />
              ) : null}
            </Sheet>
          </div>
        </div>
      </div>
    </div>
  );
}

function Sheet({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <div
      inert={!show}
      aria-hidden={!show}
      className={cn(
        "absolute inset-x-0 bottom-0 transition-[transform,opacity] duration-300 ease-out",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      {children}
    </div>
  );
}

function MapStage({ moving, dest }: { moving: boolean; dest: Destination | null }) {
  const path = useMemo(() => {
    if (!dest) return "M 28 420 C 70 360, 90 300, 140 250 S 210 180, 250 90";
    const x = 40 + dest.x * 2.1;
    const y = 40 + dest.y * 3.8;
    return `M 36 430 C 80 340, 110 280, ${x} ${y}`;
  }, [dest]);

  return (
    <svg viewBox="0 0 280 520" className="absolute inset-0 h-full w-full" aria-hidden>
      <rect width="280" height="520" fill="#0a1016" />
      <g opacity="0.38" stroke="#1d2a38" strokeWidth="8" fill="none">
        <path d="M-20 80 H300" />
        <path d="M-20 160 H300" />
        <path d="M-20 240 H300" />
        <path d="M-20 320 H300" />
        <path d="M-20 400 H300" />
        <path d="M40 -10 V540" />
        <path d="M120 -10 V540" />
        <path d="M200 -10 V540" />
        <path d="M0 500 L280 40" />
      </g>
      <g fill="#00b4db" opacity="0.9">
        <circle r="3">
          <animateMotion dur="9s" repeatCount="indefinite" path="M 20 380 H 250" />
        </circle>
        <circle r="3">
          <animateMotion dur="11s" repeatCount="indefinite" path="M 90 40 V 480" />
        </circle>
        <circle r="3">
          <animateMotion dur="8s" repeatCount="indefinite" path="M 10 200 H 270" />
        </circle>
        <circle r="3">
          <animateMotion dur="13s" repeatCount="indefinite" path="M 210 20 V 500" />
        </circle>
      </g>
      <path d={path} fill="none" stroke="#00b4db" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      <circle cx="36" cy="430" r="6" fill="#00b4db" />
      <circle cx="36" cy="430" r="6" fill="#00b4db" style={{ animation: "pulse-pin 1.8s ease-out infinite" }} />
      {moving ? (
        <circle r="5" fill="#f4f7fb" stroke="#00b4db" strokeWidth="2">
          <animateMotion dur="4.2s" repeatCount="indefinite" path={path} />
        </circle>
      ) : null}
    </svg>
  );
}

function IdleSheet({ onSearch }: { onSearch: () => void }) {
  return (
    <div className="rounded-t-2xl border-t border-line bg-surface/95 p-4 backdrop-blur-sm">
      <p className="font-display text-lg font-medium tracking-tight">Where to?</p>
      <p className="mt-0.5 text-xs text-muted">Independence Ave, Windhoek</p>
      <button
        type="button"
        onClick={onSearch}
        className="mt-3 flex h-11 w-full items-center gap-2 rounded-md bg-elevated px-3 text-left text-sm text-muted"
      >
        <MapPin className="size-4 text-accent" />
        Search a destination
      </button>
      <div className="mt-3 flex gap-2">
        {["Airport", "Grove Mall", "Maerua"].map((chip) => (
          <span key={chip} className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

function PickSheet({
  onBack,
  onChoose,
}: {
  onBack: () => void;
  onChoose: (d: Destination) => void;
}) {
  return (
    <div className="max-h-[70%] overflow-y-auto rounded-t-2xl border-t border-line bg-surface p-4">
      <button type="button" onClick={onBack} className="mb-3 inline-flex items-center gap-1 text-xs text-muted">
        <ArrowLeft className="size-3.5" /> Back
      </button>
      <p className="font-display text-base font-medium">Choose a drop-off</p>
      <ul className="mt-3 space-y-1">
        {DESTINATIONS.map((d) => (
          <li key={d.id}>
            <button
              type="button"
              onClick={() => onChoose(d)}
              className="flex w-full items-center justify-between rounded-md px-2 py-2.5 text-left hover:bg-elevated"
            >
              <span>
                <span className="block text-sm text-fg">{d.name}</span>
                <span className="block text-[11px] text-muted">{d.area}</span>
              </span>
              <span className="flex items-center gap-2 text-xs tabular-nums text-muted">
                N${quoteFare(RIDE_TYPES[0], d.km, d.mins)}
                <ChevronRight className="size-4 text-faint" />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function QuoteSheet({
  dest,
  ride,
  onRide,
  onBack,
  onConfirm,
}: {
  dest: Destination;
  ride: RideId;
  onRide: (id: RideId) => void;
  onBack: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="rounded-t-2xl border-t border-line bg-surface p-4">
      <button type="button" onClick={onBack} className="mb-2 inline-flex items-center gap-1 text-xs text-muted">
        <ArrowLeft className="size-3.5" /> Back
      </button>
      <p className="text-xs text-muted">To {dest.name}</p>
      <p className="font-display text-base font-medium">Choose your ride</p>
      <ul className="mt-3 max-h-52 space-y-2 overflow-y-auto">
        {RIDE_TYPES.map((r) => (
          <li key={r.id}>
            <button
              type="button"
              onClick={() => onRide(r.id)}
              className={cn(
                "flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left",
                ride === r.id ? "border-accent bg-elevated" : "border-line bg-bg",
              )}
            >
              <span>
                <span className="block text-sm font-medium">{r.name}</span>
                <span className="block text-[11px] text-muted">
                  {r.kicker} · min N${r.min}
                </span>
              </span>
              <span className="font-display text-sm tabular-nums">
                N${quoteFare(r, dest.km, dest.mins)}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onConfirm}
        className="mt-3 flex h-11 w-full items-center justify-center rounded-lg bg-accent text-sm font-medium text-bg"
      >
        Confirm N${quoteFare(RIDE_TYPES.find((r) => r.id === ride) ?? RIDE_TYPES[0], dest.km, dest.mins)}
      </button>
    </div>
  );
}

function MatchingSheet({ dest }: { dest: Destination }) {
  return (
    <div className="rounded-t-2xl border-t border-line bg-surface p-5 text-center">
      <div
        className="mx-auto mb-3 h-10 w-10 rounded-full border-2 border-line border-t-accent"
        style={{ animation: "spin 0.9s linear infinite" }}
      />
      <p className="font-display text-base font-medium">Finding a driver</p>
      <p className="mt-1 text-xs text-muted">Matching you for {dest.name}…</p>
    </div>
  );
}

function EnrouteSheet({
  dest,
  fare,
  driver,
  onDone,
}: {
  dest: Destination;
  fare: number;
  driver: (typeof DRIVERS)[number];
  onDone: () => void;
}) {
  return (
    <div className="rounded-t-2xl border-t border-line bg-surface p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs text-ok">Driver on the way</p>
          <p className="font-display text-base font-medium">{driver.name}</p>
          <p className="text-[11px] text-muted">
            {driver.car} · {driver.plate}
          </p>
        </div>
        <div className="rounded-md bg-elevated px-2 py-1 text-right">
          <p className="text-[10px] text-muted">ETA</p>
          <p className="font-display text-sm tabular-nums">{dest.mins} min</p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-md border border-line px-3 py-2 text-xs">
        <span className="inline-flex items-center gap-1.5 text-muted">
          <Shield className="size-3.5 text-accent" /> Trip sharing on
        </span>
        <span className="tabular-nums text-fg">N${fare}</span>
      </div>
      <p className="mt-2 text-[11px] text-muted">
        <Navigation className="mr-1 inline size-3" />
        Heading to {dest.name}
      </p>
      <button
        type="button"
        onClick={onDone}
        className="mt-3 h-10 w-full rounded-lg border border-line text-sm text-muted"
      >
        Book another ride
      </button>
    </div>
  );
}
