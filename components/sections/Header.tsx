import { Container } from "@/components/ui/Container";
import { MobileNavigation } from "@/components/sections/MobileNavigation";

const navigationLinks = [
  { href: "#story-01", label: "Equipment" },
  { href: "#story-02", label: "About us" },
  { href: "#story-03", label: "Blog" },
];

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 pt-6 md:pt-10">
      <Container size="wide">
        <div className="flex items-center justify-between gap-4 rounded-[var(--radius-md)] border border-border/40 bg-background/20 px-4 py-3 backdrop-blur md:px-6">
          <a
            href="#hero"
            className="text-display text-xl font-semibold tracking-[0.08em] text-foreground transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            MNTN
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1 lg:gap-2">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-foreground transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#footer"
            className="hidden rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-foreground transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:inline-flex"
          >
            Account
          </a>

          <MobileNavigation links={navigationLinks} />
        </div>
      </Container>
    </header>
  );
}
