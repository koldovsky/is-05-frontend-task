import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/sections/contact-form";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { SocialIconLink } from "@/components/ui/social-icon-link";
import { Textarea } from "@/components/ui/textarea";
import { contactInfo, socialLinks } from "@/components/sections/figmaland-data";

export function Contact() {
  return (
    <Section
      id="contact"
      className="scroll-mt-24 py-20"
      aria-labelledby="contact-title"
    >
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <h2
            id="contact-title"
            className="text-balance font-brand-display text-brand-h2 text-brand-ink"
          >
            Contact Us
          </h2>
          <p className="mt-5 font-brand-display text-brand-body text-brand-ink-muted">
            Most calendars are designed for teams. Slate is designed for
            freelancers
          </p>
        </div>

        <div className="mt-16 grid gap-12 xl:grid-cols-[minmax(0,28rem)_1fr] xl:items-start">
          <Card variant="form" className="order-2 w-full px-6 py-8 sm:px-brand-form-x sm:py-brand-form-y xl:order-1">
            <ContactForm>
              <h3 className="text-center font-brand-display text-brand-h3 text-brand-ink">
                Contact Us
              </h3>
              <FormField label="Your Name" srOnly>
                <Input
                  name="name"
                  autoComplete="name"
                  placeholder="Your Name"
                  required
                />
              </FormField>
              <FormField label="Your Email" srOnly>
                <Input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Your Email"
                  required
                  spellCheck={false}
                />
              </FormField>
              <FormField label="Your Message" srOnly>
                <Textarea
                  name="message"
                  autoComplete="off"
                  placeholder="Your Message"
                  required
                />
              </FormField>
              <Button type="submit" className="w-fit">
                Send
              </Button>
            </ContactForm>
          </Card>

          <div className="order-1 flex min-w-0 flex-col gap-10 xl:order-2">
            <div className="grid gap-6 text-center font-brand-display text-brand-small text-brand-ink-muted xl:grid-cols-3">
              <div className="flex flex-col items-center gap-3">
                <MapPinIcon className="size-8 text-brand-primary" />
                <p>{contactInfo.address}</p>
              </div>
              <div className="flex flex-col items-center gap-3">
                <PhoneIcon className="size-8 text-brand-primary" />
                <p>
                  <a
                    className="rounded-sm transition-colors hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                    href={`tel:${contactInfo.phone.replace(/[^+\d]/g, "")}`}
                  >
                    {contactInfo.phone}
                  </a>
                </p>
              </div>
              <div className="flex flex-col items-center gap-3">
                <MailIcon className="size-8 text-brand-primary" />
                <p>
                  <a
                    className="rounded-sm transition-colors hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                    href={`mailto:${contactInfo.email}`}
                  >
                    {contactInfo.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="relative aspect-[516/323] overflow-hidden rounded-brand-media border border-brand-border">
              <Image
                src="/figma/map-screen.png"
                alt="Map showing the Figmaland office location"
                fill
                sizes="(min-width: 64rem) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex justify-center gap-4 xl:justify-start" aria-label="Social links">
              {socialLinks.map((link) => (
                <SocialIconLink
                  key={link.kind}
                  href={link.href}
                  kind={link.kind}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
