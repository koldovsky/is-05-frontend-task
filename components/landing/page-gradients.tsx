export function PageGradients() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -right-[10%] -top-[15%] size-[min(900px,85vw)] rounded-full bg-glow-hero opacity-70 blur-[80px]" />
      <div className="absolute -left-[15%] top-[18%] size-[min(820px,80vw)] rounded-full bg-glow-products opacity-80 blur-[100px]" />
      <div className="absolute left-[35%] top-[42%] size-[min(640px,65vw)] -translate-x-1/2 rounded-full bg-glow-accent opacity-60 blur-[90px]" />
    </div>
  );
}
