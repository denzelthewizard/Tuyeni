import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/landing/sections";
import { SiteChrome } from "@/components/layout/site-chrome";
import { TermsBody } from "@/lib/legal";

export const Route = createFileRoute("/terms")({ component: TermsPage });

function TermsPage() {
  return (
    <SiteChrome>
      <main>
        <PageHero kicker="Legal" title="Terms of service" />
        <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <TermsBody />
        </article>
      </main>
    </SiteChrome>
  );
}
