import { FeatureGrid } from "@/components/landing/feature-grid";
import { HeroSection } from "@/components/landing/hero-section";
import { LandingFooter } from "@/components/landing/landing-footer";
import { MarketingHeader } from "@/components/landing/marketing-header";

export default function LandingPage() {
  return (
    <div className="relative min-h-dvh bg-canvas text-foreground">
      <div className="pointer-events-none fixed inset-0 mesh-gradient opacity-[0.78]" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(99,102,241,0.06),transparent_50%)]" />
      <div className="relative z-10 flex min-h-dvh flex-col">
        <MarketingHeader />
        <main id="main" className="flex-1">
          <HeroSection />
          <FeatureGrid />
        </main>
        <LandingFooter />
      </div>
    </div>
  );
}
