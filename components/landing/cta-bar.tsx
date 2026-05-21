import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type CtaBarProps = {
  caption: readonly [string, string] | string[];
  buttonLabel: string;
  reversed?: boolean;
  className?: string;
};

export function CtaBar({
  caption,
  buttonLabel,
  reversed = false,
  className,
}: CtaBarProps) {
  const captionBlock = (
    <div className="flex max-w-[10rem] items-center gap-3.5 text-xs font-medium leading-4 text-primary">
      <Separator
        orientation="vertical"
        className="h-6 bg-primary data-vertical:h-6"
      />
      <p>
        {caption[0]}
        <br />
        {caption[1]}
      </p>
    </div>
  );

  const buttonBlock = (
    <Button variant="brand" size="lg" className="h-14 shrink-0">
      {buttonLabel}
    </Button>
  );

  return (
    <div
      className={cn(
        "flex w-full max-w-md flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
        reversed && "sm:flex-row-reverse",
        className
      )}
    >
      {reversed ? (
        <>
          {buttonBlock}
          {captionBlock}
        </>
      ) : (
        <>
          {captionBlock}
          {buttonBlock}
        </>
      )}
    </div>
  );
}
