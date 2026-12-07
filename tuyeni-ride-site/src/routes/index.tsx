import { createFileRoute } from "@tanstack/react-router";
import { Concierge } from "@/components/landing/concierge";
import { FarePlay } from "@/components/landing/fare-play";
import { NetworkStrip } from "@/components/landing/live-feed";
import { NamibiaLive } from "@/components/landing/namibia-map";
import {
  Download,
  DriveCta,
  FaqPreview,
  Hero,
  HowItWorks,
  Rides,
  Safety,
} from "@/components/landing/sections";
import { SiteChrome } from "@/components/layout/site-chrome";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <SiteChrome>
      <main>
        <Hero />
        <NetworkStrip />
        <FarePlay />
        <Concierge />
        <HowItWorks />
        <Rides />
        <Safety />
        <NamibiaLive />
        <DriveCta />
        <Download />
        <FaqPreview />
      </main>
    </SiteChrome>
  );
}
