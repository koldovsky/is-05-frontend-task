import type { SocialIconKind } from "@/components/ui/social-icon-link";

export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  kind: SocialIconKind;
  href: string;
};

export type PricingPlan = {
  name: string;
  description: string;
  price: string;
  highlighted?: boolean;
  features: string[];
};

export type FooterColumn = {
  title: string;
  links: NavItem[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Product", href: "#product" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { kind: "twitter", href: "https://twitter.com" },
  { kind: "facebook", href: "https://facebook.com" },
  { kind: "linkedin", href: "https://linkedin.com" },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "FREE",
    description: "Organize across all apps by hand",
    price: "0",
    features: [
      "Pricing Feature",
      "Pricing Feature",
      "Pricing Feature",
      "Pricing Feature",
      "Pricing Feature",
    ],
  },
  {
    name: "STANDARD",
    description: "Organize across all apps by hand",
    price: "10",
    highlighted: true,
    features: [
      "Pricing Feature",
      "Pricing Feature",
      "Pricing Feature",
      "Pricing Feature",
      "Pricing Feature",
    ],
  },
  {
    name: "BUSINESS",
    description: "Organize across all apps by hand",
    price: "99",
    features: [
      "Pricing Feature",
      "Pricing Feature",
      "Pricing Feature",
      "Pricing Feature",
      "Pricing Feature",
    ],
  },
];

export const contactInfo = {
  address: "6386 Spring St undefined Anchorage, Georgia 12473 United States",
  phone: "(843) 555-0130",
  email: "willie.jennings@example.com",
};

export const footerColumns: FooterColumn[] = [
  {
    title: "Pages",
    links: navItems,
  },
  {
    title: "Tomothy",
    links: [
      { label: "Eleanor Edwards", href: "#home" },
      { label: "Ted Robertson", href: "#product" },
      { label: "Annette Russell", href: "#pricing" },
      { label: "Jennie Mckinney", href: "#about" },
      { label: "Gloria Richards", href: "#contact" },
    ],
  },
  {
    title: "Jane Black",
    links: [
      { label: "Philip Jones", href: "#home" },
      { label: "Product", href: "#product" },
      { label: "Colleen Russell", href: "#pricing" },
      { label: "Marvin Hawkins", href: "#about" },
      { label: "Bruce Simmmons", href: "#contact" },
    ],
  },
];
