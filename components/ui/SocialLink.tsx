import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SocialLinkProps {
  href: string;
  label: string;
  icon: ReactNode;
  className?: string;
}

export function SocialLink({ href, label, icon, className }: SocialLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
        className,
      )}
      aria-label={label}
    >
      <span aria-hidden="true">{icon}</span>
    </a>
  );
}
