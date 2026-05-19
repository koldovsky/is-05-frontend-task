import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { SocialIconLink } from "@/components/ui/social-icon-link";
import {
  contactInfo,
  footerColumns,
  socialLinks,
} from "@/components/sections/figmaland-data";

export function Footer() {
  return (
    <footer
      id="about"
      className="scroll-mt-24 bg-brand-surface-dark py-brand-section-y text-brand-ink-inverse"
    >
      <Container className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-start">
        <div className="grid gap-10 sm:grid-cols-3">
          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={`${column.title} footer links`}>
              <h2 className="font-brand-display text-brand-h3 text-brand-ink-inverse">
                {column.title}
              </h2>
              <ul className="mt-5 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <NavLink href={link.href} tone="dark">
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-6">
          <Logo tone="dark" />
          <address className="flex flex-col gap-4 not-italic">
            <p className="flex max-w-sm items-start gap-3 font-brand-display text-brand-small text-brand-ink-inverse">
              <MapPinIcon className="mt-1 size-6 shrink-0" />
              <span>{contactInfo.address}</span>
            </p>
            <p className="flex items-center gap-3 font-brand-display text-brand-small text-brand-ink-inverse">
              <PhoneIcon className="size-6 shrink-0" />
              <a
                className="rounded-sm transition-colors hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                href={`tel:${contactInfo.phone.replace(/[^+\d]/g, "")}`}
              >
                {contactInfo.phone}
              </a>
            </p>
          </address>

          <div className="flex gap-4" aria-label="Social links">
            {socialLinks.map((link) => (
              <SocialIconLink
                key={link.kind}
                href={link.href}
                kind={link.kind}
                tone="dark"
              />
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
