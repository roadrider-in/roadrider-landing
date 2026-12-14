import { HeroSection } from "@/sections/HeroSection";
import { IntroSection } from "@/sections/IntroSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { EcosystemSection } from "@/sections/EcosystemSection";
import { WhySection } from "@/sections/WhySection";
import { DownloadSection } from "@/sections/DownloadSection";
import { BusinessAccessSection } from "@/sections/BusinessAccessSection";

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <EcosystemSection />
      <WhySection />
      <DownloadSection />
      <BusinessAccessSection />
    </main>
  );
}
