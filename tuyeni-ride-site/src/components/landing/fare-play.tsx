import { useEffect, useMemo, useRef, useState } from "react";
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

// Approximate real positions, [latitude, longitude].
const PLACE: Record<string, [number, number]> = {
  indep: [-22.565, 17.0842],
  wernhil: [-22.5672, 17.0803],
  ausspann: [-22.5745, 17.084],
  klein: [-22.564, 17.104],
  grove: [-22.6219, 17.0931],
  maerua: [-22.5822, 17.0937],
  airport: [-22.4799, 17.4709],
  katutura: [-22.5386, 17.061],
  unam: [-22.612, 17.058],
  eros: [-22.6122, 17.0804],
};
const MAP_W = 640;
const MAP_H = 400;
const TILE = 256;
const routeCache = new Map<string, [number, number][]>();

// Web Mercator: world position in tile units at zoom 0 (0..1 on each axis).
function project([lat, lng]: [number, number]): [number, number] {
  const s = Math.sin((lat * Math.PI) / 180);
  return [(lng + 180) / 360, 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)];
}

function useRoute(pickup: Pickup, dest: Dest) {
  const a = PLACE[pickup.id];
  const b = PLACE[dest.id];
  const key = `${pickup.id}>${dest.id}`;
  const [route, setRoute] = useState<[number, number][] | null>(routeCache.get(key) ?? null);
  useEffect(() => {
    const hit = routeCache.get(key);
    setRoute(hit ?? null);
    if (hit) return;
    const ctl = new AbortController();
    fetch(`https://router.project-osrm.org/route/v1/driving/${a[1]},${a[0]};${b[1]},${b[0]}?overview=full&geometries=geojson`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        const c = j?.routes?.[0]?.geometry?.coordinates as [number, number][] | undefined;
        if (!c || c.length < 2) return;
        const pts = c.map(([lng, lat]) => [lat, lng] as [number, number]);
        routeCache.set(key, pts);
        setRoute(pts);
      })
      .catch(() => {});
    return () => ctl.abort();
  }, [key, a, b]);
  return { a, b, route };
}

// Google Maps, loaded once. Resolves false if the script or the key fails, and the street-tile map is used instead.
const GMAPS_KEY = "AIzaSyAG-mZ1S3c0Igb1ySPnW5mJuMGNgiAGezM";
let gmapsReady: Promise<boolean> | null = null;
function loadGoogleMaps(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (gmapsReady) return gmapsReady;
  gmapsReady = new Promise<boolean>((resolve) => {
    const w = window as any;
    if (w.google?.maps?.Map) return resolve(true);
    const timer = window.setTimeout(() => resolve(false), 8000);
    w.__tuyeniGm = () => { window.clearTimeout(timer); resolve(true); };
    w.gm_authFailure = () => { w.__tuyeniGmFailed = true; window.dispatchEvent(new Event("tuyeni-gm-failed")); resolve(false); };
    const sc = document.createElement("script");
    sc.async = true;
    sc.src = `https://maps.googleapis.com/maps/api/js?key=${GMAPS_KEY}&v=weekly&loading=async&callback=__tuyeniGm`;
    sc.onerror = () => { window.clearTimeout(timer); resolve(false); };
    document.head.appendChild(sc);
  });
  return gmapsReady;
}
const GMAP_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#0f1a24" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8ea0b0" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#071018" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#22384a" }] },
  { featureType: "road.arterial", elementType: "geometry", stylers: [{ color: "#2c485e" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#3d6079" }] },
  { featureType: "road", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#071018" }] },
  { featureType: "landscape.man_made", elementType: "geometry", stylers: [{ color: "#111f2b" }] },
];

function WindhoekMap({ pickup, dest }: { pickup: Pickup; dest: Dest }) {
  const { a, b, route } = useRoute(pickup, dest);
  const box = useRef<HTMLDivElement>(null);
  const gm = useRef<any>(null);
  const [mode, setMode] = useState<"loading" | "google" | "tiles">("loading");

  useEffect(() => {
    let live = true;
    const fail = () => live && setMode("tiles");
    window.addEventListener("tuyeni-gm-failed", fail);
    loadGoogleMaps().then((ok) => { if (live) setMode(ok && !(window as any).__tuyeniGmFailed ? "google" : "tiles"); });
    return () => { live = false; window.removeEventListener("tuyeni-gm-failed", fail); };
  }, []);

  useEffect(() => {
    if (mode !== "google" || !box.current) return;
    const g = (window as any).google.maps;
    if (!gm.current) {
      gm.current = { map: new g.Map(box.current, { styles: GMAP_STYLE, backgroundColor: "#0f1a24", disableDefaultUI: true, zoomControl: true, gestureHandling: "cooperative", clickableIcons: false }), items: [] as any[] };
    }
    const { map, items } = gm.current;
    items.forEach((i: any) => i.setMap(null));
    items.length = 0;
    const path = (route ?? [a, b]).map(([lat, lng]) => ({ lat, lng }));
    const dot = (color: string) => ({ path: g.SymbolPath.CIRCLE, scale: 7, fillColor: color, fillOpacity: 1, strokeColor: "#071018", strokeWeight: 2.5 });
    items.push(new g.Polyline({ map, path, strokeColor: "#071018", strokeOpacity: 0.8, strokeWeight: 8 }));
    items.push(route
      ? new g.Polyline({ map, path, strokeColor: "#00b4db", strokeOpacity: 1, strokeWeight: 4 })
      : new g.Polyline({ map, path, strokeOpacity: 0, icons: [{ icon: { path: "M 0,-1 0,1", strokeColor: "#00b4db", strokeOpacity: 1, scale: 3 }, offset: "0", repeat: "14px" }] }));
    items.push(new g.Marker({ map, position: path[0], title: pickup.name, icon: dot("#00b4db"), zIndex: 3 }));
    items.push(new g.Marker({ map, position: path[path.length - 1], title: dest.name, icon: dot("#f4f7fb"), zIndex: 3 }));
    const bounds = new g.LatLngBounds();
    path.forEach((p) => bounds.extend(p));
    map.fitBounds(bounds, { top: 36, right: 36, bottom: 48, left: 36 });
  }, [mode, route, a, b, pickup.name, dest.name]);

  if (mode === "tiles") return <TileMap pickup={pickup} dest={dest} a={a} b={b} route={route} />;
  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-bg">
      <div ref={box} className="h-72 w-full sm:h-80" role="img" aria-label={`Map of Windhoek showing the route from ${pickup.name} to ${dest.name}`} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-[#071018] px-3 pb-2 pt-6 pl-20 text-[11px] text-muted">
        <span className="inline-flex items-center gap-1">
          <MapPin className="size-3 text-accent" /> {pickup.name}
          <Navigation className="ml-2 size-3" /> {dest.name}
        </span>
      </div>
    </div>
  );
}

function TileMap({ pickup, dest, a, b, route }: { pickup: Pickup; dest: Dest; a: [number, number]; b: [number, number]; route: [number, number][] | null }) {
  const view = useMemo(() => {
    const line = (route ?? [a, b]).map(project);
    const xs = line.map((p) => p[0]);
    const ys = line.map((p) => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const padX = 90, padY = 70;
    const fit = Math.min((MAP_W - 2 * padX) / Math.max(maxX - minX, 1e-9), (MAP_H - 2 * padY) / Math.max(maxY - minY, 1e-9));
    const zf = Math.min(15, Math.log2(fit / TILE));
    const z = Math.max(3, Math.ceil(zf));
    const scale = 2 ** (zf - z); // tiles are drawn slightly smaller than native, so they stay sharp
    const world = TILE * 2 ** z * scale;
    const ox = ((minX + maxX) / 2) * world - MAP_W / 2;
    const oy = ((minY + maxY) / 2) * world - MAP_H / 2;
    const size = TILE * scale;
    const tiles: { k: string; x: number; y: number; url: string }[] = [];
    const n = 2 ** z;
    for (let tx = Math.floor(ox / size); tx * size < ox + MAP_W; tx++) {
      for (let ty = Math.floor(oy / size); ty * size < oy + MAP_H; ty++) {
        if (ty < 0 || ty >= n) continue;
        const wx = ((tx % n) + n) % n;
        tiles.push({ k: `${z}/${wx}/${ty}`, x: tx * size - ox, y: ty * size - oy, url: `https://${"abcd"[(wx + ty) % 4]}.basemaps.cartocdn.com/dark_all/${z}/${wx}/${ty}@2x.png` });
      }
    }
    const pts = line.map(([x, y]) => [x * world - ox, y * world - oy] as [number, number]);
    const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
    return { tiles, size, d, start: pts[0], end: pts[pts.length - 1] };
  }, [route, a, b]);

  const label = (p: [number, number], text: string, accent: boolean) => {
    const right = p[0] < MAP_W - 150;
    return (
      <text x={p[0] + (right ? 12 : -12)} y={p[1] + 4.5} textAnchor={right ? "start" : "end"} fontSize="13" fontWeight="600"
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif" fill={accent ? "#7fe3f7" : "#f4f7fb"} stroke="#071018" strokeWidth="4" paintOrder="stroke" strokeLinejoin="round">
        {text}
      </text>
    );
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-bg">
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="xMidYMid slice" className="h-72 w-full sm:h-80" role="img"
        aria-label={`Street map of Windhoek showing the route from ${pickup.name} to ${dest.name}`}>
        <rect width={MAP_W} height={MAP_H} fill="#0b1118" />
        {view.tiles.map((t) => (
          <image key={t.k} href={t.url} x={t.x} y={t.y} width={view.size + 0.5} height={view.size + 0.5} />
        ))}
        <path d={view.d} fill="none" stroke="#071018" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
        <path d={view.d} fill="none" stroke="#00b4db" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={route ? undefined : "2 9"} />
        <circle r="4.5" fill="#f4f7fb" stroke="#071018" strokeWidth="1.5">
          <animateMotion dur="4.5s" repeatCount="indefinite" path={view.d} />
        </circle>
        <circle cx={view.start[0]} cy={view.start[1]} r="7" fill="#00b4db" stroke="#071018" strokeWidth="2.5" />
        <circle cx={view.end[0]} cy={view.end[1]} r="7" fill="#f4f7fb" stroke="#071018" strokeWidth="2.5" />
        {label(view.start, pickup.name, true)}
        {label(view.end, dest.name, false)}
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#071018] px-3 pb-2 pt-6 text-[11px] text-muted">
        <span className="inline-flex items-center gap-1">
          <MapPin className="size-3 text-accent" /> {pickup.name}
          <Navigation className="ml-2 size-3" /> {dest.name}
        </span>
        <span className="text-[9.5px] text-faint">© OpenStreetMap contributors © CARTO</span>
      </div>
    </div>
  );
}
