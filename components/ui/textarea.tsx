import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/cn";

export type TextareaProps = ComponentPropsWithRef<"textarea">;

export function Textarea({ className, ref, ...props }: TextareaProps) {
  return (
    <textarea
      ref={ref}
      className={cn(
        "min-h-40 w-full resize-y rounded-md border border-brand-border-form bg-brand-surface-muted px-5 py-5 font-brand-ui text-brand-input text-brand-ink-form placeholder:text-brand-ink-form/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-red-500",
        className,
      )}
      {...props}
    />
  );
}
