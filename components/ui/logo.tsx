import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { LogoMarkIcon } from "@/components/ui/icons";

export type LogoTone = "light" | "dark";

export type LogoProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & {
  tone?: LogoTone;
};

const toneClasses: Record<LogoTone, string> = {
  light: "text-brand-ink",
  dark: "text-brand-ink-inverse",
};

export function Logo({ className, tone = "light", ...props }: LogoProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center gap-2 rounded-sm font-brand-display text-brand-h3 font-bold transition-colors hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
        toneClasses[tone],
        className,
      )}
      href="/"
      aria-label="Figmaland home"
      {...props}
    >
      <LogoMarkIcon className="size-6" />
      <span>Figmaland</span>
    </Link>
  );
}
