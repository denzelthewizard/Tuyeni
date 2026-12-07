import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Field, PageHero, inputClass } from "@/components/landing/sections";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/site";

export const Route = createFileRoute("/contact")({ component: ContactPage });

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      const prev = JSON.parse(localStorage.getItem("tuyeni-contact") ?? "[]") as unknown[];
      localStorage.setItem(
        "tuyeni-contact",
        JSON.stringify([...prev, { name, email, message, at: Date.now() }]),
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
          kicker="Contact"
          title="Get in touch"
          body="We’re here to help. Contact our local Namibian team for any support or inquiries."
        />
        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div className="space-y-6">
            <ContactCard title="General inquiries" value={COMPANY.email} href={`mailto:${COMPANY.email}`} />
            <ContactCard
              title="Driver support"
              value={COMPANY.driversEmail}
              href={`mailto:${COMPANY.driversEmail}`}
            />
            <ContactCard title="Phone" value={COMPANY.phone} href={COMPANY.phoneHref} />
            <ContactCard title="Address" value={COMPANY.address} />
            <div className="overflow-hidden rounded-xl border border-line">
              <iframe
                title="Tuyeni office on Andimba Toivo Ya Toivo Street, Windhoek"
                src={COMPANY.mapsEmbed}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
            {sent ? (
              <p className="text-base text-muted">
                Thanks, {name.split(" ")[0] || "there"}. We’ll reply to {email} as soon as we
                can.
              </p>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <Field id="c-name" label="Name">
                  <input
                    id="c-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field id="c-email" label="Email">
                  <input
                    id="c-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field id="c-msg" label="Message">
                  <textarea
                    id="c-msg"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-lg border border-line bg-bg px-3 py-3 text-sm text-fg placeholder:text-faint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
                  />
                </Field>
                <Button type="submit" className="w-full" size="lg">
                  Send message
                </Button>
              </form>
            )}
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}

function ContactCard({
  title,
  value,
  href,
}: {
  title: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <p className="text-xs uppercase tracking-[0.16em] text-faint">{title}</p>
      {href ? (
        <a href={href} className="mt-2 block text-sm text-fg hover:text-accent">
          {value}
        </a>
      ) : (
        <p className="mt-2 text-sm text-fg">{value}</p>
      )}
    </div>
  );
}
