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

export function SocialIconLink({
  className,
  kind,
  rel = "noopener noreferrer",
  target = "_blank",
  tone = "light",
  ...props
}: SocialIconLinkProps) {
  const Icon = icons[kind];

  return (
    <a
      aria-label={labels[kind]}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
        toneClasses[tone],
        className,
      )}
      rel={rel}
      target={target}
      {...props}
    >
      <Icon className="size-5" />
    </a>
  );
}
