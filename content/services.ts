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
};

export const services = [
  {
    slug: "property-registration",
    number: "01",
    name: "Property Registration",
    shortName: "Registration",
    template: "long",
  },
  {
    slug: "get-documents",
    number: "02",
    name: "Get Documents",
    shortName: "Get Documents",
    template: "long",
  },
  {
    slug: "building-plan-approval",
    number: "03",
    name: "Building Plan Approval",
    shortName: "Building Approvals",
    template: "short",
  },
  {
    slug: "property-tax",
    number: "04",
    name: "Property Tax",
    shortName: "Property Tax",
    template: "short",
  },
  {
    slug: "e-khata",
    number: "05",
    name: "e-Khata",
    shortName: "e-Khata",
    template: "short",
  },
] as const satisfies readonly Service[];

export const serviceHref = (slug: string) => `/services/${slug}`;
