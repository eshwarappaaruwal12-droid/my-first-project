/**
 * Testimonials (04 §1.6).
 * COPY: draft. These are placeholders, NOT real client quotes. Replace
 * them with real, approved testimonials (Figma or client) before launch.
 * Names are bracketed so a placeholder can't pass for a real person.
 */
export type Testimonial = { service: string; quote: string; name: string; role: string };

export const testimonials: Testimonial[] = [
  {
    service: "Property Registration",
    quote:
      "The team explained every document we needed and handled the Sub-Registrar appointment. Registration day was simple.",
    name: "[Client name]",
    role: "Home buyer",
  },
  {
    service: "Get Documents",
    quote:
      "We needed an Encumbrance Certificate quickly for a loan. ARTH kept us updated until it arrived.",
    name: "[Client name]",
    role: "Property owner",
  },
  {
    service: "e-Khata",
    quote:
      "Our e-Khata application had been stuck for months. ARTH sorted out the missing records.",
    name: "[Client name]",
    role: "Family property owner",
  },
  {
    service: "Building Plan Approval",
    quote:
      "One point of contact for the approval paperwork saved our project team a lot of follow-ups.",
    name: "[Client name]",
    role: "Developer",
  },
  {
    service: "Property Tax",
    quote: "Clear guidance on what to pay and the receipts we needed. No guesswork.",
    name: "[Client name]",
    role: "Investor",
  },
];
