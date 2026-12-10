/** Who We Serve audiences (04 §5). Lines are from the wireframe. */
export type Audience = { id: string; title: string; line: string };

export const audiences: Audience[] = [
  {
    id: "business",
    title: "ARTH for Business",
    line: "Documentation, registrations and approvals for developers and property businesses.",
  },
  {
    id: "individuals",
    title: "ARTH for Individuals",
    line: "Registration, e-Khata and property tax help for owners, buyers and families.",
  },
  {
    id: "channel-partners",
    title: "ARTH for CPs",
    line: "Property paperwork support for channel partners and their clients.",
  },
  {
    id: "investors",
    title: "ARTH for Investors",
    line: "Property records, approvals and documentation for investment needs.",
  },
];

export const audienceHref = (id: string) => `/who-we-serve#${id}`;
