import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/landing/sections";
import { SiteChrome } from "@/components/layout/site-chrome";
import { DriverPolicyBody } from "@/lib/legal";

export const Route = createFileRoute("/driver-policy")({ component: DriverPolicyPage });

function DriverPolicyPage() {
  return (
    <SiteChrome>
      <main>
        <PageHero kicker="Legal" title="Driver policy" />
        <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <DriverPolicyBody />
        </article>
      </main>
    </SiteChrome>
  );
}
