import { Container } from "@/components/ui/Container";

const blogLinks = [
  { href: "#", label: "About MNTN" },
  { href: "#", label: "Contributors & Writers" },
  { href: "#", label: "Write For Us" },
  { href: "#", label: "Contact Us" },
  { href: "#", label: "Privacy Policy" },
];

const companyLinks = [
  { href: "#", label: "The Team" },
  { href: "#", label: "Jobs" },
  { href: "#", label: "Press" },
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="relative z-10 border-t border-border/80 bg-background pb-16 pt-12 md:pb-24 md:pt-20"
    >
      <Container>
        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr]">
          <div className="max-w-[20rem] space-y-8">
            <a
              href="#hero"
              className="text-display inline-flex text-xl font-semibold tracking-[0.08em] text-foreground transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              MNTN
            </a>
            <p className="text-base leading-8 text-muted">
              Get out there and discover your next slope, mountain, and
              destination.
            </p>
            <p className="text-sm leading-7 text-muted-foreground">
              Copyright 2020 MNTN, Inc. Terms & Privacy
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <nav aria-label="Blog links">
              <h2 className="text-base font-semibold text-accent">
                More on The Blog
              </h2>
              <ul className="mt-5 space-y-2.5">
                {blogLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex rounded-[var(--radius-sm)] text-sm text-muted transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Company links">
              <h2 className="text-base font-semibold text-accent">
                More on MNTN
              </h2>
              <ul className="mt-5 space-y-2.5">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex rounded-[var(--radius-sm)] text-sm text-muted transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </Container>
    </footer>
  );
}
