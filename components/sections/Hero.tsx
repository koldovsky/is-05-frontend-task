import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SocialLink } from "@/components/ui/SocialLink";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-20 pt-32 md:pt-40 lg:pb-28"
    >
      <Image
        src="/images/bg-hero.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <Image
        src="/images/mg.png"
        alt=""
        aria-hidden="true"
        width={1920}
        height={1422}
        priority
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-auto w-full select-none"
        sizes="100vw"
      />
      <Image
        src="/images/bg-content.png"
        alt=""
        aria-hidden="true"
        width={1920}
        height={700}
        priority
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-auto w-full select-none"
        sizes="100vw"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[3]"
        style={{ backgroundImage: "var(--hero-overlay)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-[4] h-64 bg-gradient-to-t from-background via-background/90 to-transparent"
      />

      <Container size="wide" className="relative z-10">
        <div className="flex w-full items-start justify-between gap-8">
          <div className="hidden xl:flex xl:w-[6.25rem] xl:flex-col xl:items-center xl:gap-6">
            <p className="-rotate-90 text-xs font-bold uppercase tracking-[0.22em] text-foreground">
              Follow us
            </p>
            <SocialLink
              href="https://instagram.com"
              label="Visit Instagram"
              icon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="12" cy="12" r="3.5" stroke="currentColor" />
                  <rect
                    x="3.5"
                    y="3.5"
                    width="17"
                    height="17"
                    rx="5"
                    stroke="currentColor"
                  />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              }
            />
            <SocialLink
              href="https://x.com"
              label="Visit X"
              icon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18.5 5.5L5.5 18.5M5.5 5.5L18.5 18.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              }
            />
          </div>

          <div className="w-full max-w-[var(--container-hero)]">
            <SectionEyebrow label="A Hiking Guide" />
            <h1
              id="hero-title"
              className="mt-6 text-display text-[2.6rem] leading-[1.2] text-foreground sm:text-[3.2rem] md:text-[3.7rem] lg:text-[4.2rem] xl:text-[4.7rem]"
            >
              Be prepared for the mountains and beyond.
            </h1>
            <a
              href="#story-01"
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-foreground transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span>Scroll down</span>
              <span aria-hidden="true" className="inline-flex size-4 items-center">
                <svg
                  viewBox="0 0 16 16"
                  width="16"
                  height="16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8 2V14M8 14L3 9M8 14L13 9"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>

          <nav
            aria-label="Story progress"
            className="hidden lg:flex lg:w-[6.25rem] lg:flex-col lg:items-end"
          >
            <ol className="space-y-2 text-right text-sm font-semibold">
              <li>
                <a
                  href="#hero"
                  className="block rounded-[var(--radius-sm)] px-2 py-1 transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Start
                </a>
              </li>
              <li>
                <a
                  href="#story-01"
                  className="block rounded-[var(--radius-sm)] px-2 py-1 transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  01
                </a>
              </li>
              <li>
                <a
                  href="#story-02"
                  className="block rounded-[var(--radius-sm)] px-2 py-1 transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  02
                </a>
              </li>
              <li>
                <a
                  href="#story-03"
                  className="block rounded-[var(--radius-sm)] px-2 py-1 transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  03
                </a>
              </li>
            </ol>
          </nav>
        </div>
      </Container>
    </section>
  );
}
