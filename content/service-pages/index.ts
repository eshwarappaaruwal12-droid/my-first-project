import { getDocuments } from "./get-documents";
import { propertyRegistration } from "./property-registration";
import { buildingPlanApproval, eKhata, propertyTax } from "./short-pages";
import type { ServicePage } from "./types";

export type { LongServicePage, ServicePage, ShortServicePage } from "./types";

export const servicePages: Record<string, ServicePage> = {
  [propertyRegistration.slug]: propertyRegistration,
  [getDocuments.slug]: getDocuments,
  [buildingPlanApproval.slug]: buildingPlanApproval,
  [propertyTax.slug]: propertyTax,
  [eKhata.slug]: eKhata,
};

export const getServicePage = (slug: string): ServicePage | undefined => servicePages[slug];
