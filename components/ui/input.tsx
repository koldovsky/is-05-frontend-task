import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/cn";

export type InputProps = ComponentPropsWithRef<"input">;

export function Input({ className, ref, ...props }: InputProps) {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-brand-input border border-brand-border bg-brand-surface-muted px-5 py-4 font-brand-ui text-brand-input text-brand-ink-form placeholder:text-brand-ink-form/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-red-500",
        className,
      )}
      {...props}
    />
  );
}
