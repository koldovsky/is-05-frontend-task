import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionShell({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("px-page py-20 md:py-28", className)}>
      <div className="mx-auto w-full max-w-[1280px]">{children}</div>
    </section>
  );
}
