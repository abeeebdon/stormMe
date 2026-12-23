import { BusinessSection } from "./business-section";
import { FeatureShowcaseSection } from "./feature-showcase-section";
import { HeroSection } from "./hero-section";
import { HuddleSection } from "./huddle-section";
import { PrivacySection } from "./privacy-section";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { StatsSection } from "./stats-section";

export function LandingPage() {
  return (
    <div className="theme-light min-h-dvh bg-surface font-sans text-brand-ink">
      <SiteHeader />
      <main>
        <HeroSection />
        <FeatureShowcaseSection />
        <HuddleSection />
        <BusinessSection />
        <StatsSection />
        <PrivacySection />
      </main>
      <SiteFooter />
    </div>
  );
}
