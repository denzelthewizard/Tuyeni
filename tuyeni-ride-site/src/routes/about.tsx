import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/landing/sections";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({ component: AboutPage });

function AboutPage() {
  return (
    <SiteChrome>
      <main>
        <PageHero
          kicker="About"
          title="Namibia, for Namibia"
          body="Tuyeni is a homegrown transportation platform built in Windhoek. We match riders with independent drivers — and we take the roads we serve seriously."
        />
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <p className="text-lg leading-relaxed text-muted">
            <strong className="font-medium text-fg">Our mission</strong> is to provide Namibia
            with a world-class, homegrown transportation solution that is safe, reliable, and
            accessible for all. We are committed to empowering our local communities and
            reimagining the journey for the modern world.
          </p>
          <ul className="mt-10 space-y-8">
            <AboutPoint
              title="Safety above all"
              body="From rigorous driver screening and vehicle inspections to in-app safety features like trip sharing, your peace of mind is our top priority. Every journey with Tuyeni is a journey you can trust."
            />
            <AboutPoint
              title="Empowering local drivers"
              body="We believe in building our community from within. By providing flexible opportunities and reliable earnings, we empower local Namibian drivers to succeed and thrive. When our drivers succeed, our communities succeed."
            />
            <AboutPoint
              title="Reliability & innovation"
              body="Leveraging modern technology, we are dedicated to providing a seamless, on-time, and hassle-free experience. From transparent pricing to 24/7 support, we are constantly innovating to serve you better."
            />
          </ul>
          <div className="mt-12 flex flex-wrap gap-3">
            <Button asChild>
              <a href="/#download">Get the app</a>
            </Button>
            <Button asChild variant="outline">
              <Link to="/drive">Drive with us</Link>
            </Button>
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}

function AboutPoint({ title, body }: { title: string; body: string }) {
  return (
    <li>
      <h2 className="font-display text-xl font-medium">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
    </li>
  );
}
