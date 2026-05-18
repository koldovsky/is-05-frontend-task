import { cn } from "@/lib/cn";

interface SectionEyebrowProps {
  label: string;
  className?: string;
}

export function SectionEyebrow({ label, className }: SectionEyebrowProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-4 uppercase tracking-[0.33em] text-accent",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="h-px w-10 bg-accent sm:w-[4.5rem]"
      />
      <p className="text-[0.7rem] font-extrabold leading-6 md:text-[0.8rem]">
        {label}
      </p>
    </div>
  );
}
