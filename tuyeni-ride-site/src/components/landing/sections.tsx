import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  Headphones,
  Route,
  Share2,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { useState, type CSSProperties, type FormEvent, type MouseEvent, type ReactNode } from "react";
import { EarningsLab } from "@/components/landing/earnings";
import { HeroClock, LiveFeed } from "@/components/landing/live-feed";
import { PhoneDemo } from "@/components/landing/phone-demo";
import { Button } from "@/components/ui/button";
import { DRIVER_PERKS, FAQS, RIDE_TYPES, STEPS, WHY, rateLine } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useCountUp, useInView } from "./hooks";

const WHY_ICONS = [Clock, ShieldCheck, Wallet, Route, Headphones, Share2];

export function Hero() {
  const towns = useCountUp(8, true, 800);
  const [spot, setSpot] = useState({ x: 70, y: 40 });

  function onMove(e: MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  }

  return (
    <section
      className="relative overflow-hidden pt-24 sm:pt-28"
      onMouseMove={onMove}
    >
      <img
        src="/hero-night.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/75 to-bg/25" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent to-bg" />
      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, color-mix(in oklab, var(--color-accent) 18%, transparent), transparent 55%)`,
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-24">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-medium uppercase tracking-widest text-accent">
              Homegrown in Windhoek
            </p>
            <span className="text-xs text-faint">
              <HeroClock />
            </span>
          </div>
          <h1 className="mt-4 max-w-xl font-display text-[2.35rem] font-semibold leading-[1.08] tracking-tight text-fg sm:text-5xl lg:text-[3.35rem]">
            Ride Namibia
            <span className="block text-accent">on your terms.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Request a ride, see the fare, track your driver. Cash or in-app.
            Built here — for Windhoek, the coast, and the north.
          </p>
          <div className="mt-6 max-w-md">
            <LiveFeed />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#play">Price a ride</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/drive">Drive with Tuyeni</Link>
            </Button>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6 max-w-md">
            <div>
              <dt className="text-xs uppercase tracking-widest text-faint">Towns live</dt>
              <dd className="mt-1 font-display text-xl font-medium tabular-nums">{towns}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-faint">Support</dt>
              <dd className="mt-1 font-display text-xl font-medium">24/7</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-faint">Min. age</dt>
              <dd className="mt-1 font-display text-xl font-medium tabular-nums">18</dd>
            </div>
          </dl>
        </div>
        <div className="flex justify-center lg:justify-end">
          <PhoneDemo />
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      id="how"
      ref={ref}
      className="scroll-mt-20 border-t border-line py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">How it works</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Three taps. You’re moving.
        </h2>
        <p className="mt-3 max-w-xl text-base text-muted">
          Click a step — the line follows. Same flow as the app in your pocket.
        </p>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.n}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "h-full w-full rounded-xl border p-6 text-left transition-colors duration-200 sm:p-7",
                  active === i
                    ? "border-accent bg-surface"
                    : "border-line bg-bg hover:border-line-strong",
                  inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                )}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <p className="font-display text-sm tabular-nums text-accent">{step.n}</p>
                <h3 className="mt-4 text-xl font-medium">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-6 h-1 overflow-hidden rounded-full bg-elevated">
          <div
            className="h-full bg-accent transition-[width] duration-300 ease-out"
            style={{ width: `${((active + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}

export function Rides() {
  const [active, setActive] = useState<(typeof RIDE_TYPES)[number]["id"]>("economy");
  const current = RIDE_TYPES.find((r) => r.id === active) ?? RIDE_TYPES[0]!;

  return (
    <section id="rides" className="scroll-mt-20 border-t border-line bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">Ride types</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          A ride for every occasion.
        </h2>
        <div className="mt-8 flex flex-wrap gap-2">
          {RIDE_TYPES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setActive(r.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm",
                active === r.id ? "border-accent bg-bg text-fg" : "border-line text-muted",
              )}
            >
              {r.name}
            </button>
          ))}
        </div>
        <div className="mt-8 grid items-stretch overflow-hidden rounded-xl border border-line bg-bg lg:grid-cols-2">
          <img
            key={current.id}
            src={current.image}
            alt={current.imageAlt}
            className="h-64 w-full object-cover lg:h-full"
          />
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <p className="text-xs uppercase tracking-widest text-accent">{current.kicker}</p>
            <h3 className="mt-2 font-display text-3xl">{current.name}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{current.description}</p>
            <p className="mt-4 font-display text-lg tabular-nums">
              {rateLine(current)}
            </p>
            <p className="mt-1 text-xs text-faint">
              {current.seats} seats · minimum N${current.min}
              {current.id === "suv" ? " · highest running cost on the app" : ""}
            </p>
            <a href="#play" className="mt-6 inline-flex items-center gap-2 text-sm text-accent">
              Price this ride <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Safety() {
  return (
    <section id="safety" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">Why Tuyeni</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Built for how Namibia actually rides.
        </h2>
        <p className="mt-3 max-w-xl text-base text-muted">
          Hover a card. Safety, cash, and a local team — not a foreign template.
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((item, i) => {
            const Icon = WHY_ICONS[i] ?? ShieldCheck;
            return (
              <TiltCard key={item.title}>
                <div className="flex size-10 items-center justify-center rounded-md bg-elevated text-accent">
                  <Icon className="size-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 text-lg font-medium">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TiltCard({ children }: { children: ReactNode }) {
  const [style, setStyle] = useState<CSSProperties>({});
  function move(e: MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setStyle({
      transform: `perspective(800px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) translateY(-4px)`,
    });
  }
  return (
    <article
      onMouseMove={move}
      onMouseLeave={() => setStyle({ transform: "perspective(800px) rotateX(0) rotateY(0)" })}
      style={style}
      className="rounded-xl border border-line bg-surface p-6 transition-transform duration-150 ease-out will-change-transform"
    >
      {children}
    </article>
  );
}

export function DriveCta() {
  return (
    <section className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-xl border border-line">
            <img
              src="/driver.jpg"
              alt="A Tuyeni driver standing beside a sedan at dusk"
              className="h-[280px] w-full object-cover object-top sm:h-[340px]"
            />
          </div>
          <p className="mt-8 text-xs font-medium uppercase tracking-widest text-accent">Drive</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Drive with Tuyeni.
          </h2>
          <p className="mt-3 text-base font-medium text-accent-deep">
            Join Namibia’s homegrown ride-hailing service.
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
            Drag the hours. Pick a city. See a weekly estimate — then apply in two minutes.
          </p>
          <ul className="mt-6 space-y-4">
            {DRIVER_PERKS.map((perk) => (
              <li key={perk.title}>
                <p className="text-sm font-medium text-fg">{perk.title}</p>
                <p className="mt-1 text-sm text-muted">{perk.body}</p>
              </li>
            ))}
          </ul>
          <Button asChild className="mt-8" size="lg">
            <Link to="/drive">
              Start earning
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
        <EarningsLab />
      </div>
    </section>
  );
}

export function Download() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const prev = JSON.parse(localStorage.getItem("tuyeni-waitlist") ?? "[]") as string[];
      localStorage.setItem("tuyeni-waitlist", JSON.stringify([...prev, email.trim()]));
    } catch {
      /* ignore */
    }
    setDone(true);
  }

  return (
    <section id="download" className="scroll-mt-20 border-t border-line bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-accent">The app</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              Let’s go.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
              Download Tuyeni for the most accurate pickup, live navigation, trip sharing,
              and exclusive ride options. Available for iOS and Android.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <StoreBadge store="apple" />
              <StoreBadge store="google" />
            </div>
            <form onSubmit={onSubmit} className="mt-8 max-w-md">
              <label htmlFor="waitlist-email" className="text-xs text-muted">
                Send a download link to your phone
              </label>
              {done ? (
                <p className="mt-3 rounded-lg border border-line bg-bg px-4 py-3 text-sm text-ok">
                  Link noted. We’ll reach you at that address.
                </p>
              ) : (
                <div className="mt-2 flex gap-2">
                  <input
                    id="waitlist-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="h-12 flex-1 rounded-lg border border-line bg-bg px-3 text-sm text-fg placeholder:text-faint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
                    autoComplete="email"
                    suppressHydrationWarning
                  />
                  <Button type="submit" size="lg">
                    Send
                  </Button>
                </div>
              )}
            </form>
          </div>
          <div className="relative overflow-hidden rounded-xl border border-line">
            <img
              src="/hero-night.jpg"
              alt="A Tuyeni ride waiting on a Windhoek street at night"
              className="h-[380px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 font-display text-lg font-medium">
              Ready to ride? Open Tuyeni.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StoreBadge({ store }: { store: "apple" | "google" }) {
  const isApple = store === "apple";
  return (
    <a
      href="#download"
      className="inline-flex h-12 min-w-[168px] items-center gap-3 rounded-lg border border-line bg-bg px-4 text-fg transition-colors duration-150 hover:border-line-strong"
    >
      {isApple ? (
        <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
          <path d="M16.37 12.64c.03-2.1 1.72-3.11 1.8-3.16-1-1.45-2.52-1.65-3.05-1.67-1.28-.13-2.52.76-3.17.76-.66 0-1.67-.74-2.75-.72-1.4.02-2.7.82-3.42 2.09-1.47 2.55-.37 6.32 1.05 8.39.7 1.01 1.52 2.15 2.6 2.11 1.05-.04 1.45-.68 2.72-.68 1.26 0 1.62.68 2.74.66 1.14-.02 1.86-1.03 2.55-2.05.81-1.17 1.14-2.31 1.16-2.37-.03-.01-2.2-.84-2.23-3.36zM14.7 6.5c.57-.7.96-1.67.85-2.64-.82.03-1.83.55-2.42 1.24-.53.61-1 1.61-.88 2.55.93.07 1.88-.47 2.45-1.15z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
          <path fill="currentColor" d="M4 3.5v17l12.5-8.5L4 3.5zm13.2 5.2-2.3 1.6 2.3 1.6 3.3-1.9-3.3-1.3zM5.2 20.7 15 14.2 12.4 12.4 5.2 20.7zM5.2 3.3 12.4 11.6 15 9.8 5.2 3.3z" />
        </svg>
      )}
      <span className="text-left leading-tight">
        <span className="block text-[10px] uppercase tracking-wider text-muted">
          {isApple ? "Download on the" : "Get it on"}
        </span>
        <span className="block text-sm font-medium">{isApple ? "App Store" : "Google Play"}</span>
      </span>
    </a>
  );
}

export function FaqPreview() {
  return (
    <section className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mx-auto text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-accent">FAQ</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Questions, answered.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-muted">
            If you don’t see yours, write to our Windhoek team.
          </p>
        </div>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {FAQS.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted">
          Still stuck?{" "}
          <Link to="/contact" className="text-accent hover:underline">
            Contact support
          </Link>
        </p>
      </div>
    </section>
  );
}

export function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span className="text-base font-medium">{q}</span>
        <span className={cn("text-accent transition-transform duration-200", open && "rotate-45")}>
          +
        </span>
      </button>
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-200 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <p className="overflow-hidden text-sm leading-relaxed text-muted">
          <span className="block pb-4">{a}</span>
        </p>
      </div>
    </div>
  );
}

export function PageHero({
  kicker,
  title,
  body,
}: {
  kicker?: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="border-b border-line bg-surface pt-24 pb-12 sm:pt-28 sm:pb-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        {kicker ? (
          <p className="text-xs font-medium uppercase tracking-widest text-accent">{kicker}</p>
        ) : null}
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-[2.75rem]">
          {title}
        </h1>
        {body ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{body}</p> : null}
      </div>
    </div>
  );
}

export function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-fg">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

export const inputClass =
  "h-12 w-full rounded-lg border border-line bg-bg px-3 text-sm text-fg placeholder:text-faint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70";
