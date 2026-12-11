import type { ShortServicePage } from "./types";

/**
 * Short service pages (04 §4). Hero lines and card titles are from the
 * wireframe; card bodies and "How ARTH helps" wording are drafted.
 * COPY: draft (pull page-specific USP wording from Figma).
 */
export const buildingPlanApproval: ShortServicePage = {
  template: "short",
  slug: "building-plan-approval",
  meta: {
    title: "Building Plan Approval Services in Bangalore",
    description:
      "Help with building plan approval documents, applications and follow-ups with the relevant authorities in Bangalore.",
  },
  hero: {
    eyebrow: "Service 03",
    title: "Building Plan Approval.",
    line: "Help with building plan approval documents, applications and follow-ups with relevant authorities.",
  },
  help: {
    items: [
      {
        icon: "documents",
        title: "Approval documents",
        body: "A clear list of the documents your plan approval needs, and help putting them together.",
      },
      {
        icon: "application",
        title: "Applications",
        body: "Help preparing and submitting the approval application correctly.",
      },
      {
        icon: "followup",
        title: "Authority follow-ups",
        body: "Follow-ups with the relevant authorities while your application is processed.",
      },
    ],
  },
  howHelps: {
    items: [
      {
        title: "One Accountable Partner",
        body: "One team for your approval paperwork and follow-ups.",
      },
      {
        title: "Strong On-Ground Network",
        body: "Local coordination with the relevant offices in Bengaluru.",
      },
      { title: "Work Progress Updates", body: "Know your application's stage and next steps." },
      { title: "Clear Charges & Timelines", body: "Upfront estimates before we begin." },
    ],
  },
};

export const propertyTax: ShortServicePage = {
  template: "short",
  slug: "property-tax",
  meta: {
    title: "Property Tax Payment Help in Bangalore",
    description:
      "Support for property tax payments, receipts and related property records in Bengaluru, from one accountable team.",
  },
  hero: {
    eyebrow: "Service 04",
    title: "Property Tax.",
    line: "Get support for property tax payments, receipts and related record requirements in Bengaluru.",
  },
  help: {
    items: [
      {
        icon: "payment",
        title: "Property tax payments",
        body: "Help working out what is due and completing the payment.",
      },
      {
        icon: "receipt",
        title: "Receipts",
        body: "Help downloading and organising your property tax receipts.",
      },
      {
        icon: "records",
        title: "Related records",
        body: "Help with the property tax records needed for registrations, loans or e-Khata.",
      },
    ],
  },
  howHelps: {
    items: [
      { title: "One Accountable Partner", body: "One team for your property tax paperwork." },
      {
        title: "Strong On-Ground Network",
        body: "Local coordination with the relevant offices in Bengaluru.",
      },
      { title: "Work Progress Updates", body: "Know where your request stands." },
      {
        title: "Clear Charges & Timelines",
        body: "Upfront estimates and documented online payments.",
      },
    ],
  },
};

export const eKhata: ShortServicePage = {
  template: "short",
  slug: "e-khata",
  meta: {
    title: "e-Khata Services in Bangalore",
    description:
      "Assistance with e-Khata applications, Khata transfers, required property records and coordination with the relevant offices in Bengaluru.",
  },
  hero: {
    eyebrow: "Service 05",
    title: "e-Khata.",
    line: "Assistance with e-Khata applications, required property records and coordination with relevant offices.",
  },
  help: {
    items: [
      {
        icon: "application",
        title: "e-Khata applications",
        body: "Help applying for a new e-Khata or a Khata transfer.",
      },
      {
        icon: "records",
        title: "Required property records",
        body: "Help gathering the property records your e-Khata application needs.",
      },
      {
        icon: "office",
        title: "Office coordination",
        body: "Coordination with the relevant offices until your application is processed.",
      },
    ],
  },
  howHelps: {
    items: [
      {
        title: "One Accountable Partner",
        body: "One team for your e-Khata paperwork and follow-ups.",
      },
      {
        title: "Strong On-Ground Network",
        body: "Local coordination with the relevant offices in Bengaluru.",
      },
      { title: "Work Progress Updates", body: "Know your application's stage and next steps." },
      { title: "Clear Charges & Timelines", body: "Upfront estimates before we begin." },
    ],
  },
};
