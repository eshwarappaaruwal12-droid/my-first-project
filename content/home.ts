/** Home page copy (04 §1). Quoted copy is from the wireframe; "COPY: draft" needs final copy. */

export const homeHero = {
  eyebrow: "Property Documentation & Registration · Bengaluru",
  title: "Property Registration & Documentation Services in Bangalore",
  tagline: "Making Property Click.",
  /* COPY: draft */
  body: "From registrations and certified copies to e-Khata, property tax and building plan approvals, ARTH coordinates the paperwork and government office follow-ups for you.",
  primary: { label: "Explore our services", href: "/services" },
  secondary: { label: "Get assistance", href: "/contact" },
};

export const homeAbout = {
  title: "Simplifying Property Paperwork in Bengaluru",
  body: "ARTH helps property owners and businesses manage property documentation, registrations and government follow-ups with one accountable team.",
  links: [
    { label: "Know more about ARTH", href: "/about" },
    { label: "Why choose ARTH?", href: "#why" },
  ],
};

export type Stat = {
  /** null = number not confirmed yet; shown as "[XXX]" and not animated. */
  value: number | null;
  /** Zero-pad to this many digits ("05"). */
  pad?: number;
  suffix?: string;
  label: string;
};

/* TODO: real numbers needed from the client before launch (04 §1). */
export const stats: Stat[] = [
  { value: null, suffix: "+", label: "Clients served" },
  { value: null, suffix: "+", label: "Requests completed" },
  { value: 5, pad: 2, label: "Featured services" },
];

export const homeServices = {
  title: "Our Property Services",
  description: "Essential property paperwork, simplified in one place.",
  cta: { label: "View all services", href: "/services" },
};

export const homeAudiences = {
  title: "Property Solutions for Every Stakeholder",
  link: { label: "Explore who we serve", href: "/who-we-serve" },
};

export const belief = {
  eyebrow: "Our Belief",
  quote: "Every property holds a dream. Every dream deserves a simpler journey.",
  attribution: "ARTH Project · Making Property Click.",
};

export const ctaBand = {
  title: "Making Property Click.",
  description: "Essential property paperwork, coordinated by one team in Bengaluru.",
};
