"use client";

import { useActionState } from "react";
import { sendJobApplication } from "./actions";

const initialState = { status: "idle" as const, message: "" };

const inputClassName =
  "w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy";

function Field({
  id,
  label,
  name,
  required = false,
  type = "text",
}: {
  id: string;
  label: string;
  name: string;
  required?: boolean;
  type?: "text" | "email" | "tel" | "url";
}) {
  return (
    <div>
      <label
        className="mb-1.5 block text-xs font-semibold text-brand-slate"
        htmlFor={id}
      >
        {label}
        {required && <span aria-hidden="true">*</span>}
      </label>
      <input
        className={inputClassName}
        id={id}
        maxLength={name === "linkedIn" ? 500 : undefined}
        name={name}
        required={required}
        type={type}
      />
    </div>
  );
}

export default function JobApplicationForm({
  jobSlug,
  jobTitle,
  isInitiative = false,
}: {
  jobSlug?: string;
  jobTitle: string;
  isInitiative?: boolean;
}) {
  const [state, formAction, pending] = useActionState(
    sendJobApplication,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-5">
      {isInitiative ? (
        <input name="applicationType" type="hidden" value="initiative" />
      ) : (
        <input name="jobSlug" type="hidden" value={jobSlug} />
      )}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="application-website">Website</label>
        <input
          autoComplete="off"
          id="application-website"
          name="website"
          tabIndex={-1}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            className="mb-1.5 block text-xs font-semibold text-brand-slate"
            htmlFor="application-job"
          >
            {isInitiative ? "Bewerbung als" : "Stellenanzeige"}
            <span aria-hidden="true">*</span>
          </label>
          <input
            className={inputClassName}
            id="application-job"
            readOnly
            required
            value={jobTitle}
          />
        </div>
        <Field id="application-first-name" label="Name" name="firstName" required />
        <Field
          id="application-last-name"
          label="Nachname"
          name="lastName"
          required
        />
        <Field id="application-phone" label="Telefon" name="phone" type="tel" />
        <Field
          id="application-email"
          label="E-Mail"
          name="email"
          required
          type="email"
        />
        <div className="sm:col-span-2">
          <Field
            id="application-linkedin"
            label="LinkedIn Profil"
            name="linkedIn"
            type="url"
          />
        </div>
        <div className="sm:col-span-2">
          <label
            className="mb-1.5 block text-xs font-semibold text-brand-slate"
            htmlFor="application-attachments"
          >
            Anhang
          </label>
          <input
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            className="block w-full rounded-sm border border-brand-border bg-white text-sm text-brand-slate file:mr-3 file:border-0 file:bg-brand-offwhite file:px-3 file:py-2.5 file:text-xs file:font-semibold file:text-brand-navy"
            id="application-attachments"
            multiple
            name="attachments"
            type="file"
          />
          <p className="mt-1 text-xs text-brand-muted">
            PDF, Word, JPG oder PNG; höchstens 5 Dateien und insgesamt 4 MB.
          </p>
        </div>
      </div>

      <p className="text-xs text-brand-muted">* Pflichtfelder</p>

      <div className="flex items-start gap-2">
        <input
          className="mt-0.5 rounded border-brand-border text-brand-navy focus:ring-brand-navy"
          id="application-privacy"
          name="privacyConsent"
          required
          type="checkbox"
        />
        <label
          className="text-xs leading-relaxed text-brand-muted"
          htmlFor="application-privacy"
        >
          Hiermit akzeptiere ich die von mir zur Kenntnis genommene{" "}
          <a
            className="underline underline-offset-2 hover:text-brand-navy"
            href="/kontakt/datenschutz/"
            rel="noreferrer"
            target="_blank"
          >
            Datenschutzerklärung
          </a>
          . Sie können diese Einwilligung jederzeit widerrufen. Dazu reicht eine
          formlose Mitteilung per E-Mail an uns.
        </label>
      </div>

      {state.message && (
        <p
          aria-live="polite"
          className={`text-sm ${
            state.status === "error" ? "text-red-700" : "text-emerald-700"
          }`}
          role={state.status === "error" ? "alert" : "status"}
        >
          {state.message}
        </p>
      )}

      <div className="flex justify-center">
        <button
          className="inline-flex min-h-11 items-center justify-center bg-brand-slate px-6 py-3 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-navy disabled:cursor-not-allowed disabled:opacity-60"
          disabled={pending}
          type="submit"
        >
          {pending ? "Wird gesendet ..." : "Bewerben"}
        </button>
      </div>
    </form>
  );
}
