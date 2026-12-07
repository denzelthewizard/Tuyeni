import { useState } from "react";
import { CITIES } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useCountUp, useInView, usePrefersReducedMotion } from "./hooks";

type City = (typeof CITIES)[number];

/** Natural Earth 110m Namibia, equirectangular. Caprivi included. */
const NAMIBIA =
  "M233.4,651.6 L202.9,612.1 L186.8,573.9 L177.7,523.0 L167.6,485.1 L153.8,404.6 L152.8,342.0 L147.6,313.5 L131.6,292.0 L110.4,248.8 L88.7,186.1 L79.8,153.2 L46.3,102.2 L43.8,62.1 L63.6,52.1 L88.2,43.2 L114.9,44.8 L139.4,68.4 L145.6,64.8 L312.3,62.5 L340.8,87.6 L440.4,95.0 L516.0,73.6 L549.6,61.8 L576.3,64.8 L592.5,76.6 L592.9,80.9 L569.7,92.7 L557.2,92.8 L530.9,113.3 L515.2,91.7 L451.8,110.0 L421.2,111.8 L420.0,298.0 L379.4,299.8 L379.5,452.4 L379.4,645.5 L342.7,672.3 L320.6,676.1 L294.8,666.2 L276.3,662.4 L269.4,640.0 L253.1,625.7 L233.4,651.6 Z";

const GRID_V = [58, 141, 224, 308, 391, 474, 557];
const GRID_H = [94, 199, 303, 408, 512, 616, 710];

export function NamibiaLive() {
  const { ref, inView } = useInView<HTMLElement>();
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState<City>(CITIES[0]!);
  const cars = useCountUp(active.cars, inView, 700);

  return (
    <section
      id="cities"
      ref={ref}
      className="scroll-mt-20 border-t border-line bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">Coverage</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Eight towns. One network.
        </h2>
        <p className="mt-3 max-w-xl text-base text-muted">
          Namibia as it actually is — coast, capital, Caprivi. Tap a pin.
        </p>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative overflow-hidden rounded-xl border border-line bg-[#071018]">
            <svg
              viewBox="0 0 640 730"
              className="h-[460px] w-full sm:h-[540px]"
              role="img"
              aria-label="Map of Namibia with Tuyeni towns"
            >
              <defs>
                <linearGradient id="land" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2a4a5e" />
                  <stop offset="55%" stopColor="#1c3548" />
                  <stop offset="100%" stopColor="#152838" />
                </linearGradient>
                <linearGradient id="ocean" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#061018" />
                  <stop offset="100%" stopColor="#0a1520" />
                </linearGradient>
                <filter id="coast-glow" x="-4%" y="-4%" width="108%" height="108%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <clipPath id="na-clip">
                  <path d={NAMIBIA} />
                </clipPath>
              </defs>

              <rect width="640" height="730" fill="url(#ocean)" />
              {GRID_V.map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="730" stroke="#13202c" strokeWidth="1" />
              ))}
              {GRID_H.map((y) => (
                <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="#13202c" strokeWidth="1" />
              ))}

              <path
                d={NAMIBIA}
                fill="none"
                stroke="#00b4db"
                strokeWidth="7"
                opacity="0.16"
                filter="url(#coast-glow)"
              />
              <path d={NAMIBIA} fill="url(#land)" stroke="#6aa0b8" strokeWidth="1.8" />

              <g clipPath="url(#na-clip)" opacity="0.7">
                <path d="M263 337 L240 220 L217 94 L207 88" fill="none" stroke="#8bd3e8" strokeWidth="1.3" strokeDasharray="4 6" />
                <path d="M263 337 L290 450 L307 547" fill="none" stroke="#8bd3e8" strokeWidth="1.3" strokeDasharray="4 6" />
                <path d="M263 337 L210 346 L159 343" fill="none" stroke="#8bd3e8" strokeWidth="1.3" strokeDasharray="4 6" />
                <path d="M240 210 L320 150 L374 95" fill="none" stroke="#8bd3e8" strokeWidth="1.2" strokeDasharray="4 6" />
              </g>

              <text
                x="70"
                y="400"
                fill="#4a6578"
                fontSize="11"
                letterSpacing="3.2"
                transform="rotate(-90 70 400)"
              >
                ATLANTIC OCEAN
              </text>
              <text x="210" y="28" fill="#4a6578" fontSize="11" letterSpacing="2.4">
                ANGOLA
              </text>
              <text x="470" y="360" fill="#4a6578" fontSize="11" letterSpacing="2.4">
                BOTSWANA
              </text>
              <text x="248" y="706" fill="#4a6578" fontSize="11" letterSpacing="2.4">
                SOUTH AFRICA
              </text>
              <text x="498" y="56" fill="#4a6578" fontSize="10" letterSpacing="1.8">
                ZAMBEZI
              </text>

              {CITIES.map((c) => {
                const on = c.name === active.name;
                return (
                  <g
                    key={c.name}
                    className="cursor-pointer"
                    onClick={() => setActive(c)}
                    role="button"
                    tabIndex={0}
                    aria-label={c.name}
                    aria-pressed={on}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActive(c);
                      }
                    }}
                  >
                    <circle cx={c.x} cy={c.y} r="14" fill="transparent" />
                    {on && !reduced ? (
                      <circle cx={c.x} cy={c.y} r="8" fill="none" stroke="#00b4db" opacity="0.45">
                        <animate attributeName="r" values="6;16;6" dur="2.2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.5;0;0.5" dur="2.2s" repeatCount="indefinite" />
                      </circle>
                    ) : null}
                    <circle
                      cx={c.x}
                      cy={c.y}
                      r={on ? 5 : 3.4}
                      fill={on ? "#00b4db" : "#f4f7fb"}
                      stroke="#071018"
                      strokeWidth="1.2"
                    />
                    {c.alwaysLabel || on ? (
                      <text
                        x={c.x + c.dx}
                        y={c.y + c.dy}
                        textAnchor={c.label === "end" ? "end" : "start"}
                        fill={on ? "#e8f7fb" : "#c5d2de"}
                        fontSize={on ? 13 : 11}
                        fontFamily="Sora, ui-sans-serif, system-ui, sans-serif"
                        fontWeight={on ? 600 : 500}
                      >
                        {c.name}
                      </text>
                    ) : null}
                  </g>
                );
              })}
            </svg>
          </div>

          <div>
            <ul className="grid grid-cols-2 gap-2">
              {CITIES.map((c) => (
                <li key={c.name}>
                  <button
                    type="button"
                    onClick={() => setActive(c)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-md border px-3 py-2.5 text-left transition-colors duration-150",
                      c.name === active.name
                        ? "border-accent bg-elevated"
                        : "border-line bg-bg hover:border-line-strong",
                    )}
                  >
                    <span>
                      <span className="block text-sm text-fg">{c.name}</span>
                      <span className="block text-xs text-faint">{c.region}</span>
                    </span>
                    <span className="size-1.5 rounded-full bg-ok" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-line bg-bg p-5">
              <p className="text-xs uppercase tracking-widest text-faint">{active.region}</p>
              <p className="mt-1 font-display text-2xl">{active.name}</p>
              <dl className="mt-4 grid grid-cols-3 gap-3">
                <div>
                  <dt className="text-xs text-faint">Cars nearby</dt>
                  <dd className="font-display text-xl tabular-nums text-accent">{cars}</dd>
                </div>
                <div>
                  <dt className="text-xs text-faint">Avg ETA</dt>
                  <dd className="font-display text-xl tabular-nums">{active.eta} min</dd>
                </div>
                <div>
                  <dt className="text-xs text-faint">Status</dt>
                  <dd className="font-display text-xl text-ok">Live</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
