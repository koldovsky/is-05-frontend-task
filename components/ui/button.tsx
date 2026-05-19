import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "inverse";

const baseButtonClasses =
  "inline-flex items-center justify-center rounded-brand-button px-brand-control-x py-brand-control-y font-brand-display text-brand-button transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:cursor-not-allowed disabled:opacity-60 aria-disabled:cursor-not-allowed aria-disabled:opacity-60";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-primary text-brand-ink-inverse hover:bg-brand-primary/90",
  inverse: "bg-brand-surface text-brand-primary hover:bg-brand-surface/90",
};

function mergeRel(rel: string | undefined, requiredTokens: string[]) {
  const tokens = new Set(rel?.split(/\s+/).filter(Boolean) ?? []);

  for (const token of requiredTokens) {
    tokens.add(token);
  }

  return Array.from(tokens).join(" ");
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  isLoading?: boolean;
};

export function Button({
  className,
  disabled,
  isLoading = false,
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(baseButtonClasses, variantClasses[variant], className)}
      disabled={disabled || isLoading}
      type={type}
      aria-busy={isLoading || undefined}
      {...props}
    />
  );
}

export type ButtonLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> & {
  children: ReactNode;
  href: string;
  variant?: ButtonVariant;
};

export function ButtonLink({
  className,
  href,
  rel,
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  const classes = cn(baseButtonClasses, variantClasses[variant], className);
  const isInternalHref =
    href.startsWith("#") || (href.startsWith("/") && !href.startsWith("//"));

  if (isInternalHref) {
    return <Link className={classes} href={href} rel={rel} {...props} />;
  }

  return (
    <a
      className={classes}
      href={href}
      rel={mergeRel(rel, ["noopener", "noreferrer"])}
      {...props}
    />
  );
}
