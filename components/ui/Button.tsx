import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "link" | "solid" | "ghost";

type SharedProps = {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  variant?: ButtonVariant;
};

type LinkButtonProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

const variantClassMap: Record<ButtonVariant, string> = {
  link: "bg-transparent text-accent hover:text-accent/80",
  solid:
    "rounded-[var(--radius-md)] border border-transparent bg-accent px-5 py-2.5 text-accent-foreground hover:bg-accent/90",
  ghost:
    "rounded-[var(--radius-md)] border border-border bg-surface px-5 py-2.5 text-foreground hover:border-accent/60 hover:text-accent",
};

const baseClassName =
  "inline-flex items-center gap-2 text-sm font-semibold tracking-[0.01em] transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export function Button(props: LinkButtonProps | NativeButtonProps) {
  if ("href" in props && typeof props.href === "string") {
    const {
      className,
      children,
      icon,
      variant = "ghost",
      ...linkProps
    } = props;
    const classes = cn(baseClassName, variantClassMap[variant], className);

    return (
      <a {...linkProps} className={classes}>
        <span>{children}</span>
        {icon}
      </a>
    );
  }

  const {
    className,
    children,
    icon,
    variant = "ghost",
    type = "button",
    ...buttonProps
  } = props;
  const classes = cn(baseClassName, variantClassMap[variant], className);

  return (
    <button type={type} {...buttonProps} className={classes}>
      <span>{children}</span>
      {icon}
    </button>
  );
}
