import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export type SectionSurface = "light" | "dark";

export type SectionProps = ComponentPropsWithoutRef<"section"> & {
  surface?: SectionSurface;
};

const surfaceClasses: Record<SectionSurface, string> = {
  light: "bg-brand-surface text-brand-ink",
  dark: "bg-brand-surface-dark text-brand-ink-inverse",
};

export function Section({
  className,
  surface = "light",
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("py-brand-section-y", surfaceClasses[surface], className)}
      {...props}
    />
  );
}
