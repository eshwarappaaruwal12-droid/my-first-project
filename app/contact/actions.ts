"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";
import {
  enquirySchema,
  serviceOptions,
  type EnquiryField,
  type EnquiryState,
  type EnquiryValues,
} from "@/lib/enquiry";

/**
 * Basic per-IP rate limit (07): 5 submissions per 10 minutes.
 * In-memory, so it is per server instance. Good enough to slow down
 * casual abuse; use a shared store (e.g. Vercel KV) if spam becomes a problem.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_PER_WINDOW;
}

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");

export async function submitEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  // Honeypot: real people never see or fill this field. Pretend success.
  if (str(formData.get("company")) !== "") return { status: "success" };

  const raw = {
    name: str(formData.get("name")),
    phone: str(formData.get("phone")),
    email: str(formData.get("email")),
    service: str(formData.get("service")),
    message: str(formData.get("message")),
    consent: str(formData.get("consent")),
  };
  const values: EnquiryValues = { ...raw, consent: raw.consent === "on" };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return {
      status: "error",
      attempt: Date.now(),
      formError: `Too many requests from this connection. Please try again in a few minutes, or call us on ${site.phone.display}.`,
      values,
    };
  }

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    const flat = z.flattenError(parsed.error).fieldErrors as Partial<
      Record<EnquiryField, string[]>
    >;
    const fieldErrors = Object.fromEntries(
      Object.entries(flat).map(([k, v]) => [k, v?.[0]]),
    ) as Partial<Record<EnquiryField, string>>;
    return { status: "error", attempt: Date.now(), fieldErrors, values };
  }

  const e = parsed.data;
  const serviceLabel = serviceOptions.find((o) => o.value === e.service)?.label ?? e.service;
  const text = [
    `Name: ${e.name}`,
    `Phone: +91 ${e.phone}`,
    `Email: ${e.email || "(not given)"}`,
    `Service: ${serviceLabel}`,
    "",
    "Message:",
    e.message || "(none)",
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      // Development without a key: log instead of sending, so the form can be tested.
      console.info(`[enquiry] RESEND_API_KEY not set; email not sent.\n${text}`);
      return { status: "success" };
    }
    console.error("[enquiry] RESEND_API_KEY is not set; cannot send enquiry email.");
    return {
      status: "error",
      attempt: Date.now(),
      formError: `Sorry, we couldn't send your request right now. Please call us on ${site.phone.display} or email ${site.email}.`,
      values,
    };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.ENQUIRY_FROM ?? "ARTH Website <enquiries@arthproject.com>",
    to: process.env.ENQUIRY_TO ?? site.email,
    replyTo: e.email || undefined,
    subject: `Callback request: ${serviceLabel} – ${e.name}`,
    text,
  });

  if (error) {
    // Log the failure reason only, never the visitor's details (07).
    console.error("[enquiry] Resend error:", error.name, error.message);
    return {
      status: "error",
      attempt: Date.now(),
      formError: `Sorry, we couldn't send your request right now. Please try again, or call us on ${site.phone.display}.`,
      values,
    };
  }

  return { status: "success" };
}
