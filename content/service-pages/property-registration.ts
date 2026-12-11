import type { LongServicePage } from "./types";

/**
 * Property Registration (04 §3, Figma 3713:87).
 * Hero copy and section headings are from the wireframe. Everything marked
 * "(Figma)" in the spec is drafted here. COPY: draft.
 */
export const propertyRegistration: LongServicePage = {
  template: "long",
  slug: "property-registration",
  meta: {
    title: "Property Registration Services in Bangalore",
    description:
      "Sale Deed, Gift Deed and other property registrations in Bangalore, with document review, Kaveri 2.0 applications and Sub-Registrar Office coordination.",
  },
  hero: {
    eyebrow: "Property Registration · Bengaluru",
    title: "Property Registration Services in Bangalore",
    lead: "Property Registration Made Simple.",
    body: "Need to register a Sale Deed, Gift Deed or another property document? ARTH Project assists with property registration requirements, Kaveri 2.0 applications and Sub-Registrar Office coordination in Bengaluru.",
  },
  whatIs: {
    title: "What Is Property Registration in Bangalore?",
    body: [
      "Property registration is the process of recording a property document, such as a Sale Deed or Gift Deed, with the government at the Sub-Registrar Office. A registered document is the legal record of the transfer or arrangement it describes.",
      "In Bengaluru, registration involves preparing the deed, paying the applicable stamp duty and registration fees, booking an appointment and completing the registration at the Sub-Registrar Office, with the parties and witnesses present. ARTH helps you prepare for each step and coordinates the process with you.",
    ],
  },
  types: {
    title: "Property Documents We Help You Register",
    items: [
      {
        title: "Sale Deed",
        body: "Registration of a property purchase, from document checks to the Sub-Registrar appointment.",
      },
      {
        title: "Gift Deed",
        body: "Transfer of property to a family member or another person as a gift, registered correctly.",
      },
      {
        title: "Partition Deed",
        body: "Division of a jointly owned or family property between co-owners.",
      },
      {
        title: "Release Deed",
        body: "Release of one co-owner's share or rights in a property in favour of another.",
      },
      {
        title: "Lease & Mortgage Deeds",
        body: "Registration of long-term leases and mortgage documents where registration applies.",
      },
      {
        title: "Other Registrations",
        body: "Other property documents that need registration. Tell us what you have and we'll guide you.",
      },
    ],
  },
  howItWorks: {
    title: "How Does Property Registration Work With ARTH?",
    steps: [
      {
        title: "Share Your Requirement",
        body: "Tell us the deed type and share the property details.",
      },
      {
        title: "Document Review",
        body: "We review your documents and list anything missing before registration.",
      },
      {
        title: "Registration Coordination",
        body: "We help with the application, fees and Sub-Registrar Office appointment.",
      },
      {
        title: "Work Progress Updates",
        body: "You know the current stage and the next step at every point.",
      },
      {
        title: "Complete Registration",
        body: "Attend the registration with our guidance and receive the registered document.",
      },
    ],
  },
  requirements: {
    title: "What Documents Are Required for Property Registration?",
    items: [
      {
        title: "Sale Deed / ownership documents",
        body: "The current owner's title documents and earlier deeds showing how ownership passed.",
      },
      {
        title: "Khata / e-Khata / land records",
        body: "Khata or e-Khata extract and the relevant land records for the property.",
      },
      {
        title: "Identity & PAN",
        body: "Identity proof and PAN of the parties, and details of the witnesses.",
      },
      {
        title: "Draft deed",
        body: "The draft of the document to be registered, with property and party details.",
      },
      {
        title: "Property tax records",
        body: "Recent property tax paid receipts for the property.",
      },
      {
        title: "Additional approvals",
        body: "Approvals or no-objection documents, where they apply to the property.",
      },
    ],
    note: "The exact list depends on the property and the type of deed. We confirm what you need after reviewing your documents.",
  },
  charges: {
    title: "What Are Property Registration Charges in Bangalore?",
    body: [
      "Registration involves government charges, such as stamp duty and registration fees, which depend on the property's value and the type of document. ARTH's service charges depend on the work your case needs.",
      "After reviewing your requirement, we share an upfront estimate of our charges, the applicable government fees and the expected timeline, before any work begins.",
    ],
  },
  cta: {
    title: "Need Help With Property Registration in Bangalore?",
    body: "Tell us what you need to register. We'll review your documents and explain the next steps.",
  },
};
