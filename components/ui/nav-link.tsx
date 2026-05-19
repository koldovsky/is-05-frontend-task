import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export type NavLinkTone = "light" | "dark";

export type NavLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  current?: boolean;
  tone?: NavLinkTone;
};

const toneClasses: Record<NavLinkTone, string> = {
  light: "text-brand-ink hover:text-brand-primary",
  dark: "text-brand-ink-inverse hover:text-brand-primary",
};

export function NavLink({
  className,
  current = false,
  tone = "light",
  ...props
}: NavLinkProps) {
  return (
    <Link
      aria-current={current ? "page" : undefined}
      className={cn(
        "rounded-sm font-brand-ui text-brand-link transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
        toneClasses[tone],
        current && "text-brand-primary",
        className,
      )}
      {...props}
    />
  );
}
