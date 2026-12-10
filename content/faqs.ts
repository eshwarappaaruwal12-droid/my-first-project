/**
 * FAQs. Questions are from the wireframe (04 §1.8).
 * COPY: draft. Answers need the final copy from Figma. Never state fixed
 * prices (04 §3.7): charges are explained after review.
 */
export type FaqCategory =
  "general" | "registration" | "get-documents" | "approvals" | "property-tax" | "e-khata";

export type Faq = { id: string; question: string; answer: string; category: FaqCategory };

export const faqs: Faq[] = [
  {
    id: "services-offered",
    category: "general",
    question: "What property services does ARTH offer in Bangalore?",
    answer:
      "ARTH offers five services in Bengaluru: property registration, property document retrieval (Certified Copies, Encumbrance Certificates and Revenue Records), building plan approval assistance, property tax assistance and e-Khata assistance.",
  },
  {
    id: "registration-missing-documents",
    category: "registration",
    question: "Can ARTH help with registration and missing documents?",
    answer:
      "Yes. We review the documents you have, tell you what is missing for registration, and can help you retrieve available records such as Certified Copies and Encumbrance Certificates before coordinating the registration.",
  },
  {
    id: "ekhata-property-tax",
    category: "e-khata",
    question: "Does ARTH assist with e-Khata and property tax?",
    answer:
      "Yes. We assist with e-Khata applications, Khata transfers and record updates, and with property tax payments, receipts and related records.",
  },
  {
    id: "building-plan-approval",
    category: "approvals",
    question: "Can ARTH help with building plan approval?",
    answer:
      "Yes. We help you prepare the required documentation, coordinate the application and follow up with the relevant authorities. Approval decisions are made by those authorities.",
  },
  {
    id: "cost",
    category: "general",
    question: "How much do ARTH services cost?",
    answer:
      "Charges depend on the service and your property's documents. After reviewing your requirement, we share an upfront estimate of our charges, applicable government fees and the expected timeline. Payments are made online and documented.",
  },
];

/** The five FAQs shown on Home, in wireframe order. */
export const homeFaqIds = [
  "services-offered",
  "registration-missing-documents",
  "ekhata-property-tax",
  "building-plan-approval",
  "cost",
];
