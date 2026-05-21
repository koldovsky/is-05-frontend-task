import Image from "next/image";

import { CtaBar } from "@/components/landing/cta-bar";
import { StarRating } from "@/components/landing/star-rating";
import { HERO_IMAGE } from "@/lib/landing/assets";
import { HERO_COPY } from "@/lib/landing/constants";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-page pb-16 pt-10 md:pb-24 md:pt-16">
      <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-2 lg:items-center lg:gap-8">
        <div className="flex flex-col gap-8">
          <StarRating label={HERO_COPY.ratingLabel} />
          <h1 className="text-display text-foreground">
            {HERO_COPY.headline[0]}
            <br />
            {HERO_COPY.headline[1]}
          </h1>
          <p className="max-w-[510px] text-base font-medium leading-6 text-foreground">
            {HERO_COPY.subcopy}
          </p>
          <CtaBar
            caption={HERO_COPY.ctaCaption}
            buttonLabel={HERO_COPY.ctaLabel}
          />
        </div>
        <div
          className="relative mx-auto aspect-[1024/966] w-full max-w-lg lg:mx-0 lg:max-w-none"
          aria-hidden
        >
          <Image
            src={HERO_IMAGE}
            alt=""
            fill
            priority
            className="object-contain drop-shadow-2xl"
            sizes="(max-width: 1024px) 100vw, 640px"
          />
        </div>
      </div>
    </section>
  );
}
