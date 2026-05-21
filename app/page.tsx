import { PageGradients } from "@/components/landing/page-gradients";
import { SiteHeader } from "@/components/sections/site-header";
import { HeroSection } from "@/components/sections/hero-section";
import { LogoStrip } from "@/components/sections/logo-strip";
import { ProductCarousel } from "@/components/sections/product-carousel";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { IntegrationsSection } from "@/components/sections/integrations-section";
import { ClosingCta } from "@/components/sections/closing-cta";
import { DashboardPreview } from "@/components/sections/dashboard-preview";

export default function Home() {
  return (
    <div className="relative isolate overflow-x-hidden bg-background">
      <PageGradients />
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <LogoStrip />
        <ProductCarousel />
        <TestimonialsSection />
        <IntegrationsSection />
        <ClosingCta />
        <DashboardPreview />
      </main>
    </div>
  );
}
