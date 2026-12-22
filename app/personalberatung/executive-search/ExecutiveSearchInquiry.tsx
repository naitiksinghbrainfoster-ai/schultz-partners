"use client";

import { useActionState } from "react";
import { sendContactEmail } from "@/app/kontakt/actions";
import {
  defaultContactRecipient,
  initialContactActionState,
} from "@/lib/contact";

export default function ExecutiveSearchInquiry() {
  const [state, formAction, pending] = useActionState(
    sendContactEmail,
    initialContactActionState,
  );

  return (
    <form
      action={formAction}
      className="flex flex-col gap-4 rounded bg-[#f2f4f6] p-5 lg:p-6"
    >
      <input name="recipient" type="hidden" value={defaultContactRecipient} />
      <input name="formType" type="hidden" value="executive_search_inquiry" />
      <div aria-hidden="true" className="hidden">
        <label htmlFor="executive-website">Website</label>
        <input autoComplete="off" id="executive-website" name="website" tabIndex={-1} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-brand-navy" htmlFor="executive-name">
          Name / Ansprechpartner *
          <input
            className="mt-2 h-11 w-full rounded border-0 bg-white px-3 text-sm text-brand-slate"
            id="executive-name"
            name="Name / Ansprechpartner"
            placeholder="Dr. Max Mustermann"
            required
          />
        </label>
        <label className="text-xs font-semibold text-brand-navy" htmlFor="executive-company">
          Unternehmen *
          <input
            className="mt-2 h-11 w-full rounded border-0 bg-white px-3 text-sm text-brand-slate"
            id="executive-company"
            name="Unternehmen"
            placeholder="Musterholding AG"
            required
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-brand-navy" htmlFor="executive-email">
          E-Mail-Adresse *
          <input
            className="mt-2 h-11 w-full rounded border-0 bg-white px-3 text-sm text-brand-slate"
            id="executive-email"
            name="E-Mail"
            placeholder="mustermann@unternehmen.de"
            required
            type="email"
          />
        </label>
        <label className="text-xs font-semibold text-brand-navy" htmlFor="executive-phone">
          Telefonnummer
          <input
            className="mt-2 h-11 w-full rounded border-0 bg-white px-3 text-sm text-brand-slate"
            id="executive-phone"
            name="Telefonnummer"
            placeholder="+49 (0) 40 ..."
            type="tel"
          />
        </label>
      </div>
      <label className="text-xs font-semibold text-brand-navy" htmlFor="executive-position">
        Zu besetzende Position / Thema
        <input
          className="mt-2 h-11 w-full rounded border-0 bg-white px-3 text-sm text-brand-slate"
          id="executive-position"
          name="Zu besetzende Position / Thema"
          placeholder="z. B. Geschäftsführer / CFO / CTO"
        />
      </label>
      <label className="text-xs font-semibold text-brand-navy" htmlFor="executive-message">
        Ihre Nachricht / Rahmenbedingungen
        <textarea
          className="mt-2 w-full resize-none rounded border-0 bg-white p-3 text-sm text-brand-slate"
          id="executive-message"
          name="Ihre Nachricht / Rahmenbedingungen"
          placeholder="Kurze Beschreibung des Suchprofils oder bevorzugte Rückrufzeit..."
          rows={3}
        />
      </label>
      <label className="flex items-start gap-3 text-xs leading-relaxed text-brand-muted">
        <input
          className="mt-0.5 rounded border-slate-300 text-brand-navy"
          name="Einwilligung Datenschutz"
          required
          type="checkbox"
          value="Ja"
        />
        Ich stimme der vertraulichen Verarbeitung meiner Angaben zu.
      </label>
      <button
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-brand-navy px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate disabled:cursor-not-allowed disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending ? "Wird gesendet ..." : "Erstgespräch vereinbaren"}
        <span aria-hidden="true" className="material-symbols-outlined text-base">
          send
        </span>
      </button>
      {state.message && (
        <p
          aria-live="polite"
          className={`rounded px-4 py-3 text-center text-sm ${
            state.status === "error"
              ? "bg-red-50 text-red-700"
              : "bg-emerald-50 text-emerald-700"
          }`}
          role={state.status === "error" ? "alert" : "status"}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
