import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Field, PageHero, inputClass } from "@/components/landing/sections";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Button } from "@/components/ui/button";
import { CITIES, DRIVER_PERKS } from "@/lib/site";

export const Route = createFileRoute("/drive")({ component: DrivePage });

function DrivePage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Windhoek");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      const prev = JSON.parse(localStorage.getItem("tuyeni-drivers") ?? "[]") as unknown[];
      localStorage.setItem(
        "tuyeni-drivers",
        JSON.stringify([...prev, { name, phone, email, city, at: Date.now() }]),
      );
    } catch {
      /* ignore */
    }
    setSent(true);
  }

  return (
    <SiteChrome>
      <main>
        <PageHero
          kicker="Drive"
          title="Become a Tuyeni driver"
          body="Join our community and start earning on your own schedule. Fill out the form — our Windhoek team will be in touch."
        />
        <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <ul className="space-y-6">
              {DRIVER_PERKS.map((p) => (
                <li key={p.title} className="rounded-xl border border-line bg-surface p-5">
                  <h2 className="font-display text-lg font-medium">{p.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              Read the{" "}
              <Link to="/driver-policy" className="text-accent hover:underline">
                driver policy
              </Link>{" "}
              before you apply.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
            {sent ? (
              <div>
                <h2 className="font-display text-2xl font-medium">Application received.</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Thank you, {name.split(" ")[0] || "there"}. Our driver support team will
                  contact you on {phone} about next steps in {city}.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <Field id="name" label="Full name">
                  <input
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                    autoComplete="name"
                  />
                </Field>
                <Field id="phone" label="Phone number">
                  <input
                    id="phone"
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={inputClass}
                    placeholder="+264 81 …"
                    autoComplete="tel"
                  />
                </Field>
                <Field id="email" label="Email address">
                  <input
                    id="email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                    autoComplete="email"
                  />
                </Field>
                <Field id="city" label="City of operation">
                  <select
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={inputClass}
                  >
                    {CITIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Button type="submit" className="mt-2 w-full" size="lg">
                  Submit application
                </Button>
              </form>
            )}
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
