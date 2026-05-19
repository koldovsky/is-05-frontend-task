import type { AnchorHTMLAttributes, ComponentType, SVGProps } from "react";
import { cn } from "@/lib/cn";
import {
  FacebookIcon,
  LinkedInIcon,
  TwitterIcon,
} from "@/components/ui/icons";

export type SocialIconKind = "twitter" | "facebook" | "linkedin";
export type SocialIconTone = "light" | "dark";

export type SocialIconLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "aria-label" | "children"
> & {
  kind: SocialIconKind;
  tone?: SocialIconTone;
};

const icons: Record<SocialIconKind, ComponentType<SVGProps<SVGSVGElement>>> = {
  twitter: TwitterIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
};

const labels: Record<SocialIconKind, string> = {
  twitter: "Twitter",
  facebook: "Facebook",
  linkedin: "LinkedIn",
};

const toneClasses: Record<SocialIconTone, string> = {
  light: "text-brand-ink hover:text-brand-primary",
  dark: "text-brand-ink-inverse hover:text-brand-primary",
};

function mergeRel(rel: string | undefined, requiredTokens: string[]) {
  const tokens = new Set(rel?.split(/\s+/).filter(Boolean) ?? []);

  for (const token of requiredTokens) {
    tokens.add(token);
  }

  return Array.from(tokens).join(" ");
}

export function SocialIconLink({
  className,
  kind,
  rel = "noopener noreferrer",
  target = "_blank",
  tone = "light",
  ...props
}: SocialIconLinkProps) {
  const Icon = icons[kind];
  const safeRel =
    target === "_blank" ? mergeRel(rel, ["noopener", "noreferrer"]) : rel;

  return (
    <a
      aria-label={labels[kind]}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
        toneClasses[tone],
        className,
      )}
      rel={safeRel}
      target={target}
      {...props}
    >
      <Icon className="size-5" />
    </a>
  );
}
