"use client";

import Image from "next/image";
import { useState } from "react";

import { CaptionPill } from "@/components/landing/caption-pill";
import { SectionShell } from "@/components/landing/section-shell";
import { Button } from "@/components/ui/button";
import { INTEGRATION_ICONS } from "@/lib/landing/assets";
import { INTEGRATIONS_COPY } from "@/lib/landing/constants";
import { cn } from "@/lib/utils";

export function IntegrationsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <SectionShell id="integrations" className="text-center">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
        <CaptionPill>{INTEGRATIONS_COPY.caption}</CaptionPill>
        <h2 className="text-section-heading text-foreground">
          {INTEGRATIONS_COPY.title}
        </h2>
        <Button variant="brand" className="h-12">
          {INTEGRATIONS_COPY.cta}
        </Button>
      </div>

      <div
        className="mx-auto mt-16 flex max-w-4xl flex-wrap justify-center gap-4"
        role="list"
        aria-label="Integration apps"
      >
        {INTEGRATION_ICONS.map(({ name, src }, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={name}
              type="button"
              role="listitem"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "flex size-[148px] flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive &&
                  "scale-105 border-brand-muted ring-2 ring-brand-muted/30"
              )}
              aria-pressed={isActive}
              aria-label={name}
            >
              <span
                className={cn(
                  "flex size-[106px] items-center justify-center rounded-xl bg-muted p-6",
                  isActive && "bg-primary/10"
                )}
              >
                <Image
                  src={src}
                  alt=""
                  width={48}
                  height={48}
                  className={cn(
                    "size-12 opacity-70",
                    isActive && "opacity-100"
                  )}
                />
              </span>
            </button>
          );
        })}
      </div>
    </SectionShell>
  );
}
