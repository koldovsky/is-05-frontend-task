import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { NavLink } from "@/components/ui/nav-link";
import { SocialIconLink } from "@/components/ui/social-icon-link";
import { navItems, socialLinks } from "@/components/sections/figmaland-data";
import { MobileNavSheet } from "@/components/sections/mobile-nav-sheet";

export function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 text-brand-ink-inverse">
      <Container className="flex min-h-24 items-center justify-between gap-8 py-4">
        <nav className="hidden items-center gap-8 xl:flex" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href} tone="dark">
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Logo tone="dark" className="shrink-0" />

        <div
          className="hidden items-center gap-4 xl:flex"
          aria-label="Social links"
        >
          {socialLinks.map((link) => (
            <SocialIconLink
              key={link.kind}
              href={link.href}
              kind={link.kind}
              tone="dark"
            />
          ))}
        </div>

        <MobileNavSheet navItems={navItems} socialLinks={socialLinks} />
      </Container>
    </header>
  );
}
