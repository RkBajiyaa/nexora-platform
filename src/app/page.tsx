import { Hero } from "@/components/home/hero";
import { StatsBar } from "@/components/home/stats-bar";
import { AdvantagesGrid } from "@/components/home/advantages-grid";
import { HowItWorks } from "@/components/home/how-it-works";
import { ProtectionSection } from "@/components/home/protection-section";
import { ProductsPreview } from "@/components/home/products-preview";
import { CtaSection } from "@/components/home/cta-section";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <AdvantagesGrid />
      <HowItWorks />
      <ProtectionSection />
      <ProductsPreview />
      <CtaSection />
    </>
  );
}
