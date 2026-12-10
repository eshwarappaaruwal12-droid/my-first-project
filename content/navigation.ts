import { serviceHref, services } from "./services";

export type NavLink = { label: string; href: string };

/** Main nav (04 §Global). "Contact us" is rendered separately as the Accent button. */
export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Who We Serve", href: "/who-we-serve" },
  { label: "About", href: "/about" },
  { label: "Blogs", href: "/blogs" },
  { label: "FAQs", href: "/faqs" },
];

export const contactLink: NavLink = { label: "Contact us", href: "/contact" };

/** Footer columns (04 §Global). The Contact column is built from content/site.ts. */
export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About ARTH", href: "/about" },
      { label: "Blogs", href: "/blogs" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: services.map((s) => ({ label: s.shortName, href: serviceHref(s.slug) })),
  },
  {
    // TODO: point these at anchors once the Who We Serve page exists (step 6).
    title: "Who we serve",
    links: [
      { label: "Business", href: "/who-we-serve#business" },
      { label: "Individuals", href: "/who-we-serve#individuals" },
      { label: "Channel Partners", href: "/who-we-serve#channel-partners" },
      { label: "Investors", href: "/who-we-serve#investors" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

/** True when `href` is the current page or a parent section of it. */
export function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
