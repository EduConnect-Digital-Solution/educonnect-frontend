import { PublicLayout } from "@/components/marketing/layout/public-layout";
import { HeroSection } from "@/components/marketing/landing/hero-section";
import { TrustStrip } from "@/components/marketing/landing/trust-strip";
import { ProductShowcase } from "@/components/marketing/landing/product-showcase";
import { HowItWorks } from "@/components/marketing/landing/how-it-works";
import { FaqSection } from "@/components/marketing/landing/faq-section";
import { CtaBand } from "@/components/marketing/landing/cta-band";
import { FaqMotion } from "@/components/marketing/ui/faq-motion";

export function Home() {
  return <PublicLayout title="Connected School Management">
    <HeroSection />
    <TrustStrip />
    <ProductShowcase />
    <HowItWorks />
    <FaqSection />
    <CtaBand />
    <FaqMotion />
  </PublicLayout>;
}
