import Image from "next/image";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type TestimonialCardProps = {
  quote: string;
  body: string;
  name: string;
  role: string;
  avatarSrc?: string;
  className?: string;
};

export function TestimonialCard({
  quote,
  body,
  name,
  role,
  avatarSrc,
  className,
}: TestimonialCardProps) {
  return (
    <Card
      size="sm"
      className={cn(
        "gap-0 rounded-(--radius-card) border-border bg-card py-0 ring-0",
        className
      )}
    >
      <CardContent className="space-y-6 px-8 pb-0 pt-12">
        <p className="text-base font-semibold text-foreground">{quote}</p>
        <p className="text-base leading-6 text-muted-foreground">{body}</p>
      </CardContent>
      <CardFooter className="mt-auto flex items-center gap-4 border-0 bg-transparent px-8 pb-8 pt-10">
        {avatarSrc ? (
          <Image
            src={avatarSrc}
            alt=""
            width={48}
            height={48}
            className="size-12 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div
            className="size-12 shrink-0 rounded-full bg-muted"
            aria-hidden
          />
        )}
        <div>
          <p className="font-medium text-foreground">{name}</p>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </CardFooter>
    </Card>
  );
}
