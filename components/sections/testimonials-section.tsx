import { Button } from "@/components/ui/button";
import { SectionShell } from "@/components/landing/section-shell";
import { TestimonialCard } from "@/components/sections/testimonial-card";
import { AVATAR_IMAGES } from "@/lib/landing/assets";
import { TESTIMONIALS, TESTIMONIALS_COPY } from "@/lib/landing/constants";

export function TestimonialsSection() {
  return (
    <SectionShell id="testimonials">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start lg:gap-16">
        <div className="space-y-8">
          <h2 className="text-section-heading max-w-xl text-foreground">
            {TESTIMONIALS_COPY.title}
          </h2>
          <Button variant="brand" className="h-12">
            {TESTIMONIALS_COPY.cta}
          </Button>
        </div>
        <p className="max-w-sm text-base leading-6 text-muted-foreground lg:pt-16">
          {TESTIMONIALS_COPY.description}
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {TESTIMONIALS.map((item, index) => (
          <TestimonialCard
            key={index}
            {...item}
            avatarSrc={AVATAR_IMAGES[index] ?? AVATAR_IMAGES[0]}
          />
        ))}
      </div>
    </SectionShell>
  );
}
