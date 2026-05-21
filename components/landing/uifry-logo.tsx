import { cn } from "@/lib/utils";

export function UifryLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span
        className="flex size-9 items-center justify-center rounded-full bg-primary"
        aria-hidden
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5 text-primary-foreground"
          fill="currentColor"
        >
          <path d="M12 2c2 4 6 5 6 10a6 6 0 1 1-12 0c0-5 4-6 6-10z" />
        </svg>
      </span>
      <span className="sr-only">UIFry</span>
    </div>
  );
}
