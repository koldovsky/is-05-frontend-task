"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { SectionShell } from "@/components/landing/section-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PRODUCT_IMAGES } from "@/lib/landing/assets";
import { PRODUCTS, PRODUCTS_COPY } from "@/lib/landing/constants";
import { cn } from "@/lib/utils";

function ProductCard({
  title,
  description,
  imageSrc,
  featured,
}: {
  title: string;
  description: string;
  imageSrc: string;
  featured?: boolean;
}) {
  return (
    <Card
      className={cn(
        "h-[380px] w-[300px] shrink-0 snap-start gap-0 overflow-hidden rounded-(--radius-card) border-border bg-card py-0 ring-0 transition-shadow hover:ring-1 hover:ring-brand-muted/40",
        featured && "ring-1 ring-brand-muted/50"
      )}
    >
      <div
        className={cn(
          "relative h-[304px] overflow-hidden bg-muted/40",
          featured &&
            "after:absolute after:inset-0 after:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brand-primary)_25%,transparent),transparent)]"
        )}
      >
        <Image
          src={imageSrc}
          alt=""
          fill
          className="object-cover"
          sizes="300px"
        />
      </div>
      <CardContent className="space-y-1 px-8 pb-8 pt-6">
        <p className="text-base font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

export function ProductCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === "left" ? -324 : 324;
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <SectionShell id="products" className="overflow-hidden">
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-section-heading max-w-xl text-foreground">
          {PRODUCTS_COPY.title}
        </h2>
        <Button variant="brand" className="h-12 shrink-0 self-start sm:self-auto">
          {PRODUCTS_COPY.cta}
        </Button>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="region"
        aria-label="Product carousel"
      >
        {PRODUCTS.map((product, index) => (
          <ProductCard
            key={index}
            {...product}
            imageSrc={PRODUCT_IMAGES[index] ?? PRODUCT_IMAGES[0]}
          />
        ))}
      </div>

      <div className="mt-8 flex gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          className="rounded-full border-border bg-card"
          aria-label="Previous products"
          onClick={() => scroll("left")}
        >
          <ChevronLeft className="size-5" />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          className="rounded-full border-border bg-card"
          aria-label="Next products"
          onClick={() => scroll("right")}
        >
          <ChevronRight className="size-5" />
        </Button>
      </div>
    </SectionShell>
  );
}
