import Image from "next/image";

import { TRUST_LOGO_IMAGES } from "@/lib/landing/assets";
import { cn } from "@/lib/utils";

export function LogoStrip({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "px-page border-y border-border py-8",
        className
      )}
    >
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-10 md:gap-16">
        {TRUST_LOGO_IMAGES.map(({ name, src }) => (
          <Image
            key={name}
            src={src}
            alt={`${name} logo`}
            width={120}
            height={32}
            className="h-8 w-auto opacity-50 grayscale"
          />
        ))}
      </div>
    </div>
  );
}
