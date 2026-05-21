import Image from "next/image";

import { SectionShell } from "@/components/landing/section-shell";
import { DASHBOARD_IMAGE } from "@/lib/landing/assets";

export function DashboardPreview() {
  return (
    <SectionShell className="pb-28 pt-0">
      <div className="relative aspect-[1155/821] w-full overflow-hidden rounded-(--radius-card) border border-border bg-brand-elevated">
        <Image
          src={DASHBOARD_IMAGE}
          alt="UIFry analytics dashboard showing charts, metrics, and project data"
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 1280px"
        />
      </div>
    </SectionShell>
  );
}
