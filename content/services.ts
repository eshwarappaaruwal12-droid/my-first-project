/**
 * The five ARTH services. Step 2 only needs names and slugs (nav, footer,
 * "other services" links). Page content gets added in steps 4 and 5.
 */
export type ServiceTemplate = "long" | "short";

export type Service = {
  slug: string;
  number: string;
  /** Full name used in headings. */
  name: string;
  /** Short label for footer, pills and breadcrumbs. */
  shortName: string;
  template: ServiceTemplate;
  /** One or two lines for the Home page cards. COPY: draft (pull from Figma). */
  summary: string;
  /** Link label on cards, e.g. "Explore Registration". */
  exploreLabel: string;
};

export const services = [
  {
    slug: "property-registration",
    number: "01",
    name: "Property Registration",
    shortName: "Registration",
    template: "long",
    summary:
      "Sale Deed, Gift Deed and other registrations, with Sub-Registrar Office coordination.",
    exploreLabel: "Explore Registration",
  },
  {
    slug: "get-documents",
    number: "02",
    name: "Get Documents",
    shortName: "Get Documents",
    template: "long",
    summary: "Certified Copies, Encumbrance Certificates and Revenue Records, retrieved for you.",
    exploreLabel: "Explore Get Documents",
  },
  {
    slug: "building-plan-approval",
    number: "03",
    name: "Building Plan Approval",
    shortName: "Building Approvals",
    template: "short",
    summary: "Approval documents, applications and follow-ups with the relevant authorities.",
    exploreLabel: "Explore Approvals",
  },
  {
    slug: "property-tax",
    number: "04",
    name: "Property Tax",
    shortName: "Property Tax",
    template: "short",
    summary: "Property tax payments, receipts and related record requirements.",
    exploreLabel: "Explore Property Tax",
  },
  {
    slug: "e-khata",
    number: "05",
    name: "e-Khata",
    shortName: "e-Khata",
    template: "short",
    summary: "e-Khata applications, Khata transfers and property record updates.",
    exploreLabel: "Explore e-Khata",
  },
] as const satisfies readonly Service[];

export const serviceHref = (slug: string) => `/services/${slug}`;
