import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[38rem] w-full max-w-full items-center overflow-hidden bg-brand-surface-dark text-brand-ink-inverse"
      aria-labelledby="hero-title"
    >
      <Image
        src="/figma/hero-background.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 size-full object-cover object-top"
      />
      <div className="absolute inset-0 -z-10 bg-brand-surface-dark/45" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-brand-surface-dark [clip-path:polygon(0_38%,50%_100%,100%_38%,100%_100%,0_100%)]" />

      <Container className="relative z-10 flex max-w-full flex-col items-center px-6 pb-40 pt-40 text-center sm:pt-48">
        <h1
          id="hero-title"
          className="max-w-3xl text-balance font-brand-display text-[clamp(2.75rem,13vw,4rem)] font-bold leading-tight tracking-[0.0125rem] text-brand-ink-inverse lg:text-brand-h1"
        >
          The best products start with Figma
        </h1>
        <p className="mt-6 max-w-3xl font-brand-display text-brand-body text-brand-ink-inverse/90 sm:text-brand-h4">
          Most calendars are designed for teams. Slate is designed for
          freelancers
        </p>
        <ButtonLink href="#pricing" className="mt-16">
          Try For Free
        </ButtonLink>
      </Container>
    </section>
  );
}
