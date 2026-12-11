import type { ProcessStep } from "@/components/blocks/ProcessSteps";

export type CardItem = {
  title: string;
  body: string;
  /** Optional bullet list (Get Documents types). */
  list?: string[];
  /** Optional link under the card. */
  link?: { label: string; href: string };
};

type Section = { title: string };

export type LongServicePage = {
  template: "long";
  slug: string;
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; lead: string; body: string };
  whatIs: Section & { body: string[] };
  types: Section & { items: CardItem[] };
  howItWorks: Section & { steps: ProcessStep[] };
  requirements: Section & { items: CardItem[]; note: string };
  charges: Section & { body: string[] };
  cta: { title: string; body: string };
};

export type ShortServicePage = {
  template: "short";
  slug: string;
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; line: string };
  help: {
    items: (CardItem & {
      icon: "documents" | "application" | "followup" | "payment" | "receipt" | "records" | "office";
    })[];
  };
  howHelps: { items: CardItem[] };
};

export type ServicePage = LongServicePage | ShortServicePage;
