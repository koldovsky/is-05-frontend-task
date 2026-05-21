import { CaptionPill } from "@/components/landing/caption-pill";
import { CtaBar } from "@/components/landing/cta-bar";
import { SectionShell } from "@/components/landing/section-shell";
import { CLOSING_CTA_COPY } from "@/lib/landing/constants";

export function ClosingCta() {
  return (
    <SectionShell id="cta">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-16">
        <div className="space-y-6">
          <CaptionPill>{CLOSING_CTA_COPY.caption}</CaptionPill>
          <h2 className="text-section-heading text-foreground">
            {CLOSING_CTA_COPY.title}
          </h2>
          <p className="max-w-lg text-base leading-6 text-muted-foreground">
            {CLOSING_CTA_COPY.body}
          </p>
        </div>
        <CtaBar
          caption={CLOSING_CTA_COPY.ctaCaption}
          buttonLabel={CLOSING_CTA_COPY.ctaLabel}
          reversed
        />
      </div>
    </SectionShell>
  );
}
