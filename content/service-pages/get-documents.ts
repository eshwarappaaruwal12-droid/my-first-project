import type { LongServicePage } from "./types";

/**
 * Get Documents (04 §3, Figma 3713:88).
 * Hero copy and section headings are from the wireframe. Everything marked
 * "(Figma)" in the spec is drafted here. COPY: draft.
 */
export const getDocuments: LongServicePage = {
  template: "long",
  slug: "get-documents",
  meta: {
    title: "Property Document Retrieval Services in Bangalore",
    description:
      "Get Certified Copies, Encumbrance Certificates (EC) and Revenue Records in Bangalore, with government office coordination and work updates.",
  },
  hero: {
    eyebrow: "Get Documents · Bengaluru",
    title: "Property Document Retrieval Services in Bangalore",
    lead: "Property Documents Made Simple.",
    body: "Need a Certified Copy, Encumbrance Certificate (EC) or Revenue Document? ARTH Project helps you retrieve available property records in Bengaluru with government office coordination, work updates and document delivery assistance.",
  },
  whatIs: {
    title: "What Is Property Document Retrieval?",
    body: [
      "Property document retrieval means getting official copies of records about a property from the offices that hold them. You may need them to buy or sell a property, apply for a loan, complete a registration or replace a lost document.",
      "Each type of record comes from a different office and needs different details to request. ARTH helps you work out which records you need, prepares the requests and follows up until the available documents are issued.",
    ],
  },
  types: {
    title: "What Property Documents Can We Help You Retrieve?",
    items: [
      {
        title: "Certified Copies (CC)",
        body: "Official copies of documents registered at the Sub-Registrar Office.",
        list: ["Sale Deeds", "Gift and Partition Deeds", "Other registered documents"],
        link: { label: "Request a Certified Copy", href: "/contact" },
      },
      {
        title: "Encumbrance Certificate (EC)",
        body: "A record of registered transactions on a property over a chosen period.",
        list: ["EC for a chosen period", "EC for home loans", "EC for buying or selling"],
        link: { label: "Request an EC", href: "/contact" },
      },
      {
        title: "Revenue Documents",
        body: "Land and revenue records held by the revenue department.",
        list: ["RTC / land records", "Mutation records", "Survey records"],
        link: { label: "Request Revenue Documents", href: "/contact" },
      },
    ],
  },
  howItWorks: {
    title: "How Does Document Retrieval Work With ARTH?",
    steps: [
      {
        title: "Share Your Requirement",
        body: "Tell us which document you need and share the property details you have.",
      },
      {
        title: "Review & Confirm",
        body: "We confirm the details, the office involved and the expected timeline.",
      },
      {
        title: "Retrieval Coordination",
        body: "We prepare the request and follow up with the relevant office.",
      },
      {
        title: "Work Progress Updates",
        body: "You know the current stage of your request and any next steps.",
      },
      {
        title: "Receive Your Documents",
        body: "Receive the issued documents, with delivery assistance where needed.",
      },
    ],
  },
  requirements: {
    title: "What Details Are Needed to Retrieve Property Documents?",
    items: [
      {
        title: "Certified Copies",
        body: "The document number, year of registration and the Sub-Registrar Office where it was registered, if available.",
      },
      {
        title: "Encumbrance Certificates",
        body: "The property's description, its property or survey number and the period the EC should cover.",
      },
      {
        title: "Revenue Documents",
        body: "The survey number and the village, hobli and taluk the land falls under.",
      },
    ],
    note: "Missing some details? Share what you have and we'll help you find the rest. Documents can only be issued where the office holds the record.",
  },
  charges: {
    title: "How Much Does Property Document Retrieval Cost?",
    body: [
      "Costs depend on the type of document, the period or number of records involved and any government fees that apply. ARTH's service charges depend on the work your request needs.",
      "After reviewing your requirement, we share an upfront estimate of our charges, the applicable government fees and the expected timeline, before any work begins.",
    ],
  },
  cta: {
    title: "Need Help Retrieving Property Documents in Bangalore?",
    body: "Tell us which documents you need. We'll confirm the details and handle the follow-ups.",
  },
};
