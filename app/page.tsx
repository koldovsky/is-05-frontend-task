import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Navbar } from "@/components/sections/navbar";
import { Pricing } from "@/components/sections/pricing";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-brand-button focus:bg-brand-primary focus:px-brand-control-x focus:py-brand-control-y focus:font-brand-display focus:text-brand-button focus:text-brand-ink-inverse focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="overflow-x-hidden">
        <Hero />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
