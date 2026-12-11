import { z } from "zod";
import { services } from "@/content/services";

/** Service options for the enquiry form: the five services plus "Not sure". */
export const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.name })),
  { value: "not-sure", label: "Not sure" },
];

const serviceValues = serviceOptions.map((o) => o.value) as [string, ...string[]];

/** Strip spaces, dashes, +91 / 91 / 0 prefixes → 10-digit Indian mobile. */
export function normalisePhone(raw: string): string {
  const digits = raw
    .replace(/[\s\-().]/g, "")
    .replace(/^\+?91(?=\d{10}$)/, "")
    .replace(/^0(?=\d{10}$)/, "");
  return digits;
}

/** Indian mobile numbers: 10 digits starting 6–9 (07 §Enquiry form). */
const indianMobile = /^[6-9]\d{9}$/;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Please keep your name under 100 characters."),
  phone: z
    .string()
    .transform(normalisePhone)
    .refine((v) => indianMobile.test(v), "Please enter a valid 10-digit Indian mobile number."),
  email: z
    .string()
    .trim()
    .max(200)
    .refine(
      (v) => v === "" || z.email().safeParse(v).success,
      "Please enter a valid email address, or leave it blank.",
    ),
  service: z.enum(serviceValues, { error: "Please choose a service, or “Not sure”." }),
  message: z.string().trim().max(2000, "Please keep your message under 2,000 characters."),
  consent: z.literal("on", { error: "Please agree so we can contact you about your enquiry." }),
});

export type EnquiryField = keyof z.input<typeof enquirySchema>;

/** Values echoed back so the form keeps what the visitor typed after an error. */
export type EnquiryValues = Partial<Record<Exclude<EnquiryField, "consent">, string>> & {
  consent?: boolean;
};

export type EnquiryState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      /** Changes on every failed submit, so the form remounts with these values. */
      attempt: number;
      fieldErrors?: Partial<Record<EnquiryField, string>>;
      formError?: string;
      values: EnquiryValues;
    };
