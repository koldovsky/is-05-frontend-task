import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerSize = "default" | "hero" | "wide";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  size?: ContainerSize;
}

const sizeClassMap: Record<ContainerSize, string> = {
  default: "max-w-[var(--container)]",
  hero: "max-w-[var(--container-hero)]",
  wide: "max-w-[var(--container-wide)]",
};

export function Container({
  children,
  className,
  size = "default",
  ...rest
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 md:px-8 xl:px-20",
        sizeClassMap[size],
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
