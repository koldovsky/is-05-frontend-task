import { cn } from "@/lib/cn";

interface SectionNumberProps {
  value: string;
  className?: string;
}

export function SectionNumber({ value, className }: SectionNumberProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -left-1 top-0 -z-10 text-[5.5rem] font-bold leading-none text-white/10 sm:text-[7rem] lg:-left-14 lg:-top-8 lg:text-[12.5rem]",
        className,
      )}
    >
      {value}
    </span>
  );
}
