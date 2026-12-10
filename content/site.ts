/**
 * Site-wide facts. Single source for contact details, URLs and the title
 * pattern (07 §SEO).
 */
export const site = {
  name: "ARTH",
  legalName: "ARTH Project",
  tagline: "Making Property Click.",
  // TODO: confirm production domain before launch.
  url: "https://arthproject.com",
  titleSuffix: "ARTH – Property Services in Bengaluru",
  description:
    "Property registration, document retrieval, building plan approval, property tax and e-Khata help in Bengaluru, coordinated by one accountable team.",
  phone: {
    display: "+91 84959 10000",
    href: "tel:+918495910000",
  },
  email: "info@arthproject.com",
  whatsapp: "https://wa.me/918495910000",
  city: "Bengaluru",
  // TODO(03 §9): full street address for the Contact page and JSON-LD.
  address: "Bengaluru, Karnataka, India",
} as const;

export const pageTitle = (page: string) => `${page} | ${site.titleSuffix}`;
