import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/landing/sections";
import { SiteChrome } from "@/components/layout/site-chrome";
import { PrivacyBody } from "@/lib/legal";

export const Route = createFileRoute("/privacy")({ component: PrivacyPage });

function PrivacyPage() {
  return (
    <SiteChrome>
      <main>
        <PageHero kicker="Legal" title="Privacy policy" />
        <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <PrivacyBody />
        </article>
      </main>
    </SiteChrome>
  );
}
