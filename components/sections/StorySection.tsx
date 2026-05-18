import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionNumber } from "@/components/ui/SectionNumber";
import { cn } from "@/lib/cn";

interface StorySectionProps {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
  ctaLabel: string;
}

export function StorySection({
  number,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  reverse = false,
  ctaLabel,
}: StorySectionProps) {
  const sectionId = `story-${number}`;

  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-title`}
      className="mb-[var(--section-gap-mobile)] md:mb-[var(--section-gap-tablet)] xl:mb-[var(--section-gap)]"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-20">
          <article
            className={cn(
              "relative mx-auto w-full max-w-[var(--container-text)]",
              reverse && "lg:order-2",
            )}
          >
            <SectionNumber value={number} />
            <SectionEyebrow label={eyebrow} />
            <h2
              id={`${sectionId}-title`}
              className="mt-6 text-display text-[2.25rem] leading-[1.12] text-foreground sm:text-[2.7rem] lg:text-[3.3rem] xl:text-[4rem]"
            >
              {title}
            </h2>
            <p className="mt-6 text-base leading-8 text-muted">{description}</p>
            <Button
              href="#footer"
              variant="link"
              className="mt-8 px-0 py-0 text-sm"
              icon={<span aria-hidden="true">→</span>}
            >
              {ctaLabel}
            </Button>
          </article>

          <div className={cn("mx-auto w-full", reverse && "lg:order-1")}>
            <ContentImage
              src={image}
              alt={imageAlt}
              className="mx-auto max-w-[30rem] md:max-w-[37.5rem] lg:max-w-none"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
