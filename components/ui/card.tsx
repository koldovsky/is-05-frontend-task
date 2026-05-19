import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export type CardVariant = "default" | "contrast" | "form";

export type CardProps = ComponentPropsWithoutRef<"div"> & {
  variant?: CardVariant;
};

const variantClasses: Record<CardVariant, string> = {
  default:
    "rounded-brand-card border border-brand-border-card bg-brand-surface text-brand-ink shadow-brand-card",
  contrast:
    "rounded-brand-card border border-brand-border-card bg-brand-primary text-brand-ink-inverse shadow-brand-card",
  form: "rounded-brand-form-card border border-brand-border-form bg-brand-surface text-brand-ink shadow-brand-card",
};

export function Card({
  className,
  variant = "default",
  ...props
}: CardProps) {
  return <div className={cn(variantClasses[variant], className)} {...props} />;
}
