import { createFileRoute, Link } from "@tanstack/react-router";
import { FaqItem, PageHero } from "@/components/landing/sections";
import { SiteChrome } from "@/components/layout/site-chrome";
import { FAQS } from "@/lib/site";

export const Route = createFileRoute("/faq")({ component: FaqPage });

function FaqPage() {
  return (
    <SiteChrome>
      <main>
        <PageHero
          kicker="Help"
          title="Frequently asked questions"
          body="Have a question? If you don’t see it below, contact our Windhoek team."
        />
        <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <div className="divide-y divide-line border-y border-line">
            {FAQS.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">
            Need a person?{" "}
            <Link to="/contact" className="text-accent hover:underline">
              Get in touch
            </Link>
            .
          </p>
        </section>
      </main>
    </SiteChrome>
  );
}
