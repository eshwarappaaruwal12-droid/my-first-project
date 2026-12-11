"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useId, useRef, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { ChevronDown, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { submitEnquiry } from "@/app/contact/actions";
import { buttonClasses } from "@/components/ui/Button";
import { site } from "@/content/site";
import { serviceOptions, type EnquiryField, type EnquiryState } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

const initialState: EnquiryState = { status: "idle" };

const fieldBase =
  "w-full rounded-md border border-border bg-card px-4 text-body text-primary placeholder:text-secondary/70 " +
  "transition-[border-color,box-shadow] duration-fast ease-out " +
  "focus:border-brand focus:shadow-[0_0_0_3px_var(--color-focus)] focus:outline-none focus-visible:outline-none " +
  "aria-invalid:border-error";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-small text-error">
      <CircleAlert aria-hidden strokeWidth={1.5} className="mt-0.5 size-4 shrink-0" />
      {message}
    </p>
  );
}

function Field({
  label,
  htmlFor,
  optional,
  error,
  errorId,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  error?: string;
  errorId: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-small font-medium text-primary">
        {label}
        {optional ? <span className="font-normal text-secondary"> (optional)</span> : null}
      </label>
      {children}
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={buttonClasses({ variant: "accent", size: "lg", className: "w-full sm:w-auto" })}
    >
      {pending ? (
        <>
          <LoaderCircle aria-hidden strokeWidth={1.5} className="size-4.5 animate-spin" />
          Sending…
        </>
      ) : (
        "Request a callback"
      )}
    </button>
  );
}

/**
 * Contact enquiry form (04 §9, 07 §Enquiry form). Server Action + zod.
 * Errors show inline under each field; success replaces the form.
 */
export function EnquiryForm({ successMascotSrc }: { successMascotSrc?: string | null }) {
  const [state, action] = useActionState(submitEnquiry, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;

  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const values = state.status === "error" ? state.values : {};
  const err = (f: EnquiryField) => errors[f];
  const describedBy = (f: EnquiryField, extra?: string) =>
    [err(f) ? id(`${f}-error`) : null, extra].filter(Boolean).join(" ") || undefined;

  // Move focus to the first invalid field, or to the success message.
  useEffect(() => {
    if (state.status === "success") {
      successRef.current?.focus();
      return;
    }
    if (state.status === "error") {
      const first = formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]");
      (first ?? formRef.current?.querySelector<HTMLElement>("[data-form-error]"))?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex animate-success-in flex-col items-center py-6 text-center focus:outline-none motion-reduce:animate-none"
      >
        {successMascotSrc ? (
          <Image
            src={successMascotSrc}
            alt=""
            width={160}
            height={160}
            className="h-40 w-auto object-contain"
          />
        ) : (
          <span className="inline-flex size-16 items-center justify-center rounded-pill bg-alt text-leaf">
            <CircleCheck aria-hidden strokeWidth={1.5} className="size-8" />
          </span>
        )}
        <h2 className="mt-6 text-h3">Request received.</h2>
        <p className="mt-2 text-secondary">Our team will call you back.</p>
        <p className="mt-6 text-small text-secondary">
          Need us sooner? Call{" "}
          <a href={site.phone.href} className="font-medium text-brand underline underline-offset-2">
            {site.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      // Remount after each failed submit so every field (incl. <select>) shows
      // what was submitted; React's form reset alone doesn't restore a select.
      key={state.status === "error" ? state.attempt : "idle"}
      ref={formRef}
      action={action}
      noValidate
      className="flex flex-col gap-6"
    >
      {state.status === "error" && state.formError ? (
        <p
          data-form-error
          tabIndex={-1}
          role="alert"
          className="flex items-start gap-2 rounded-md border border-error/40 bg-card p-4 text-small text-error focus:outline-none"
        >
          <CircleAlert aria-hidden strokeWidth={1.5} className="mt-0.5 size-4 shrink-0" />
          {state.formError}
        </p>
      ) : null}

      {/* Honeypot (07): hidden from people and assistive tech; bots fill it. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor={id("company")}>Company</label>
        <input id={id("company")} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Field label="Full name" htmlFor={id("name")} error={err("name")} errorId={id("name-error")}>
        <input
          id={id("name")}
          name="name"
          type="text"
          autoComplete="name"
          required
          defaultValue={values.name}
          aria-invalid={!!err("name")}
          aria-describedby={describedBy("name")}
          className={cn(fieldBase, "min-h-12")}
        />
      </Field>

      <Field
        label="Phone number"
        htmlFor={id("phone")}
        error={err("phone")}
        errorId={id("phone-error")}
      >
        <div className="flex">
          <span
            id={id("phone-prefix")}
            className="inline-flex min-h-12 items-center rounded-l-md border border-r-0 border-border bg-alt px-4 text-body text-secondary"
          >
            +91
          </span>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            required
            defaultValue={values.phone}
            aria-invalid={!!err("phone")}
            aria-describedby={describedBy("phone", id("phone-prefix"))}
            className={cn(fieldBase, "min-h-12 rounded-l-none")}
          />
        </div>
      </Field>

      <Field
        label="Email"
        optional
        htmlFor={id("email")}
        error={err("email")}
        errorId={id("email-error")}
      >
        <input
          id={id("email")}
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={values.email}
          aria-invalid={!!err("email")}
          aria-describedby={describedBy("email")}
          className={cn(fieldBase, "min-h-12")}
        />
      </Field>

      <Field
        label="Service"
        htmlFor={id("service")}
        error={err("service")}
        errorId={id("service-error")}
      >
        <div className="relative">
          <select
            id={id("service")}
            name="service"
            required
            defaultValue={values.service ?? ""}
            aria-invalid={!!err("service")}
            aria-describedby={describedBy("service")}
            className={cn(fieldBase, "min-h-12 appearance-none pr-11")}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden
            strokeWidth={1.5}
            className="pointer-events-none absolute top-1/2 right-4 size-4.5 -translate-y-1/2 text-secondary"
          />
        </div>
      </Field>

      <Field
        label="Message"
        optional
        htmlFor={id("message")}
        error={err("message")}
        errorId={id("message-error")}
      >
        <textarea
          id={id("message")}
          name="message"
          rows={4}
          defaultValue={values.message}
          placeholder="Tell us briefly what you need help with."
          aria-invalid={!!err("message")}
          aria-describedby={describedBy("message")}
          className={cn(fieldBase, "py-3")}
        />
      </Field>

      <div>
        <div className="flex items-start gap-3">
          <input
            id={id("consent")}
            name="consent"
            type="checkbox"
            required
            defaultChecked={values.consent}
            aria-invalid={!!err("consent")}
            aria-describedby={describedBy("consent")}
            className="mt-1 size-5 shrink-0 accent-forest"
          />
          <label htmlFor={id("consent")} className="text-small text-secondary">
            I agree to ARTH contacting me about this enquiry by phone, WhatsApp or email. See our{" "}
            <Link href="/privacy" className="font-medium text-brand underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </label>
        </div>
        <FieldError id={id("consent-error")} message={err("consent")} />
      </div>

      <div>
        <SubmitButton />
      </div>
    </form>
  );
}
