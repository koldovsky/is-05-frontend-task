import Image from "next/image";
import { cn } from "@/lib/cn";

interface ContentImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

export function ContentImage({
  src,
  alt,
  priority = false,
  className,
}: ContentImageProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface shadow-[0_18px_50px_rgba(2,12,19,0.48)] aspect-[283/360]",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes="(max-width: 768px) 90vw, (max-width: 1024px) 75vw, 40vw"
      />
    </div>
  );
}
