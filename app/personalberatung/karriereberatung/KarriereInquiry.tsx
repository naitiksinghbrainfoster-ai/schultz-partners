"use client";

import { useActionState } from "react";
import { sendContactEmail } from "@/app/kontakt/actions";
import {
  defaultContactRecipient,
  initialContactActionState,
} from "@/lib/contact";

export default function KarriereInquiry() {
  const [state, formAction, pending] = useActionState(
    sendContactEmail,
    initialContactActionState,
  );

  return (
    <form
      action={formAction}
      className="space-y-4 rounded bg-white p-5 text-brand-slate shadow-md md:p-6"
    >
      <input name="recipient" type="hidden" value={defaultContactRecipient} />
      <input name="formType" type="hidden" value="career_inquiry" />
      <div aria-hidden="true" className="hidden">
        <label htmlFor="career-website">Website</label>
        <input autoComplete="off" id="career-website" name="website" tabIndex={-1} />
      </div>
      <h3 className="font-serif text-xl font-semibold text-brand-navy">
        Direktanfrage
      </h3>
      <label className="block text-xs font-semibold text-brand-muted" htmlFor="career-name">
        Vor- &amp; Nachname
        <input
          className="mt-2 h-11 w-full rounded border-0 bg-[#f2f4f6] px-3 text-sm text-brand-slate"
          id="career-name"
          name="Name"
          placeholder="z. B. Dr. Michael Weber"
          required
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-brand-muted" htmlFor="career-email">
          E-Mail
          <input
            className="mt-2 h-11 w-full rounded border-0 bg-[#f2f4f6] px-3 text-sm text-brand-slate"
            id="career-email"
            name="E-Mail"
            placeholder="name@beispiel.de"
            required
            type="email"
          />
        </label>
        <label className="text-xs font-semibold text-brand-muted" htmlFor="career-phone">
          Telefon
          <input
            className="mt-2 h-11 w-full rounded border-0 bg-[#f2f4f6] px-3 text-sm text-brand-slate"
            id="career-phone"
            name="Telefonnummer"
            placeholder="0170 1234567"
            required
            type="tel"
          />
        </label>
      </div>
      <label className="block text-xs font-semibold text-brand-muted" htmlFor="career-topic">
        Gewünschter Schwerpunkt
        <select
          className="mt-2 h-11 w-full rounded border-0 bg-[#f2f4f6] px-3 text-sm text-brand-slate"
          id="career-topic"
          name="Gewünschter Schwerpunkt"
        >
          <option>Karrierecoaching on the Job</option>
          <option>Karriereberatung – Berufliche Neuorientierung</option>
          <option>Bewerbungsberatung & Interview Training</option>
          <option>LINC Personality Profiler</option>
          <option>Outplacement-Beratung</option>
        </select>
      </label>
      <label className="flex items-start gap-2 text-xs leading-relaxed text-brand-muted">
        <input
          className="mt-0.5 rounded border-slate-300 text-brand-navy"
          name="Einwilligung Datenschutz"
          required
          type="checkbox"
          value="Ja"
        />
        Ich akzeptiere die{" "}
        <a className="underline" href="/kontakt/datenschutz/">
          Datenschutzerklärung
        </a>
        .
      </label>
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
      <button
        className="min-h-12 w-full rounded bg-brand-navy px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate disabled:cursor-not-allowed disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending ? "Wird gesendet ..." : "Gespräch anfragen"}
      </button>
    </form>
  );
}
