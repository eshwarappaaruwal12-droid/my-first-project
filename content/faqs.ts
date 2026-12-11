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
  // ---- Property Registration (8 incl. "registration-missing-documents") ----
  {
    id: "registration-what-is",
    category: "registration",
    question: "What does property registration mean in Bangalore?",
    answer:
      "It means recording a property document, such as a Sale Deed or Gift Deed, at the Sub-Registrar Office after paying the applicable stamp duty and registration fees. The registered document is the legal record of the transaction.",
  },
  {
    id: "registration-kaveri",
    category: "registration",
    question: "Can ARTH help with Kaveri 2.0 applications?",
    answer:
      "Yes. We help you prepare the details and documents for the online registration application and coordinate the Sub-Registrar Office appointment.",
  },
  {
    id: "registration-presence",
    category: "registration",
    question: "Do I need to be present at the Sub-Registrar Office?",
    answer:
      "In most cases, the parties to the document and the witnesses need to be present for registration. We tell you who needs to attend and what to bring before the appointment.",
  },
  {
    id: "registration-deeds",
    category: "registration",
    question: "Which documents can ARTH help me register?",
    answer:
      "We help with Sale Deeds, Gift Deeds, Partition Deeds, Release Deeds, lease and mortgage deeds, and other property documents that need registration.",
  },
  {
    id: "registration-timeline",
    category: "registration",
    question: "How long does property registration take?",
    answer:
      "It depends on how ready your documents are and on appointment availability. After reviewing your case, we give you an estimated timeline and keep you updated on progress.",
  },
  {
    id: "registration-charges",
    category: "registration",
    question: "What are the charges for property registration?",
    answer:
      "Government charges such as stamp duty and registration fees depend on the property and the document type. We share an upfront estimate of these and of our service charges after reviewing your requirement.",
  },
  {
    id: "registration-updates",
    category: "registration",
    question: "How will I know the status of my registration?",
    answer:
      "We share work progress updates at each stage, so you always know where your registration stands and what happens next.",
  },

  // ---- Get Documents (8) ----
  {
    id: "documents-what-is-cc",
    category: "get-documents",
    question: "What is a Certified Copy of a property document?",
    answer:
      "A Certified Copy is an official copy of a registered document, such as a Sale Deed, issued by the office where the document was registered.",
  },
  {
    id: "documents-what-is-ec",
    category: "get-documents",
    question: "What is an Encumbrance Certificate (EC)?",
    answer:
      "An EC lists the registered transactions on a property over a chosen period. It is commonly needed when buying or selling a property, or applying for a home loan.",
  },
  {
    id: "documents-revenue",
    category: "get-documents",
    question: "Which revenue documents can ARTH help retrieve?",
    answer:
      "We help with available land and revenue records, such as RTC and land records, mutation records and survey records.",
  },
  {
    id: "documents-details-needed",
    category: "get-documents",
    question: "What details do I need to request a document?",
    answer:
      "It depends on the document. For example, a Certified Copy needs the document number and year, while an EC needs the property details and period. If you are missing details, share what you have and we'll help.",
  },
  {
    id: "documents-lost",
    category: "get-documents",
    question: "I've lost my original documents. Can ARTH help?",
    answer:
      "We can help you request Certified Copies of registered documents and other available records. Documents can only be issued where the office holds the record.",
  },
  {
    id: "documents-timeline",
    category: "get-documents",
    question: "How long does it take to get property documents?",
    answer:
      "Timelines depend on the document type and the office involved. We give you an estimate after confirming your request and keep you updated until it's issued.",
  },
  {
    id: "documents-cost",
    category: "get-documents",
    question: "How much does document retrieval cost?",
    answer:
      "Costs depend on the document type, the number of records and the government fees that apply. We share an upfront estimate after reviewing your requirement.",
  },
  {
    id: "documents-delivery",
    category: "get-documents",
    question: "How will I receive my documents?",
    answer: "We share the issued documents with you and can assist with delivery where needed.",
  },

  // ---- Building Plan Approval (2 incl. "building-plan-approval") ----
  {
    id: "approvals-documents",
    category: "approvals",
    question: "What documents are needed for building plan approval?",
    answer:
      "Typically ownership documents, Khata or e-Khata records, tax receipts and the building plan drawings, though requirements vary by property. We confirm the exact list after reviewing your case.",
  },

  // ---- Property Tax (2) ----
  {
    id: "tax-payment",
    category: "property-tax",
    question: "Can ARTH help me pay my property tax?",
    answer:
      "Yes. We help you work out what is due, complete the payment and keep the receipt for your records.",
  },
  {
    id: "tax-receipts",
    category: "property-tax",
    question: "Can ARTH help me get old property tax receipts?",
    answer:
      "Yes. We help you download or request available property tax receipts and related records, for example for a registration or loan.",
  },

  // ---- e-Khata (2 incl. "ekhata-property-tax") ----
  {
    id: "ekhata-transfer",
    category: "e-khata",
    question: "Can ARTH help with a Khata transfer?",
    answer:
      "Yes. We help with Khata transfer applications after a sale, gift or inheritance, including gathering the required property records.",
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

/** FAQ category shown on each service page. */
export const serviceFaqCategory: Record<string, FaqCategory> = {
  "property-registration": "registration",
  "get-documents": "get-documents",
  "building-plan-approval": "approvals",
  "property-tax": "property-tax",
  "e-khata": "e-khata",
};

export const faqsForService = (slug: string) =>
  faqs.filter((f) => f.category === serviceFaqCategory[slug]);
