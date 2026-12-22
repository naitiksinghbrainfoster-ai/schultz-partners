"use client";

import { useActionState } from "react";
import { sendContactEmail } from "@/app/kontakt/actions";
import {
  defaultContactRecipient,
  initialContactActionState,
} from "@/lib/contact";
import { homeCopy } from "@/lib/home-copy";

const fieldClassName =
  "w-full rounded-lg border border-slate-200 bg-[#f8f9fa] px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-800 focus:bg-white focus:outline-none";
const labelClassName =
  "mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-slate-500";

function PrivacyConsent({ id }: { id: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <input
        className="mt-0.5 rounded border-slate-300 text-brand-navy focus:ring-brand-navy"
        id={id}
        name="Einwilligung Datenschutz"
        required
        type="checkbox"
        value="Ja"
      />
      <label className="text-[11px] leading-relaxed text-slate-500" htmlFor={id}>
        Ich akzeptiere die{" "}
        <a
          className="underline hover:text-brand-navy"
          href="/kontakt/datenschutz/"
        >
          Datenschutzerklärung
        </a>
        .
      </label>
    </div>
  );
}

export default function HomeContactForms({
  content,
}: {
  content: Record<string, string>;
}) {
  const [state, formAction, pending] = useActionState(
    sendContactEmail,
    initialContactActionState,
  );
  const text = (key: string, fallback: string) =>
    homeCopy(content, `home.contact.form.${key}`, fallback);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl sm:p-8">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-amber-200/60 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          {text("badge", "Streng vertraulich")}
        </div>
        <h3 className="mb-1 font-serif text-2xl text-slate-900">
          {text("title", "Unverbindliches Erstgespräch vereinbaren")}
        </h3>
        <p className="mb-6 text-xs text-slate-500">
          {text("description", "Schildern Sie uns Ihr Anliegen und wählen Sie, ob Sie ein Erstgespräch oder einen Rückruf wünschen. Ihre Anfrage wird direkt an den ausgewählten Ansprechpartner gesendet.")}
        </p>
        <form
          action={formAction}
          className="space-y-4"
          data-server-action
        >
          <input
            name="recipient"
            type="hidden"
            value={defaultContactRecipient}
          />
          <input name="formType" type="hidden" value="homepage_contact" />
          <div aria-hidden="true" className="hidden">
            <label htmlFor="home-contact-website">Website</label>
            <input
              autoComplete="off"
              id="home-contact-website"
              name="website"
              tabIndex={-1}
            />
          </div>
          <div className="grid gap-3.5 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <label className={labelClassName} htmlFor="home-contact-salutation">
                Anrede
              </label>
              <select
                className={fieldClassName}
                id="home-contact-salutation"
                name="Anrede"
              >
                <option>Herr</option>
                <option>Frau</option>
                <option>Divers</option>
              </select>
            </div>
            <div className="sm:col-span-4">
              <label className={labelClassName} htmlFor="home-contact-first-name">
                {text("first_name_label", "Vorname *")}
              </label>
              <input
                autoComplete="given-name"
                className={fieldClassName}
                id="home-contact-first-name"
                name="Vorname"
                placeholder={text("first_name_placeholder", "Maximilian")}
                required
                type="text"
              />
            </div>
            <div className="sm:col-span-5">
              <label className={labelClassName} htmlFor="home-contact-last-name">
                {text("last_name_label", "Nachname *")}
              </label>
              <input
                autoComplete="family-name"
                className={fieldClassName}
                id="home-contact-last-name"
                name="Nachname"
                placeholder={text("last_name_placeholder", "Mustermann")}
                required
                type="text"
              />
            </div>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className={labelClassName} htmlFor="home-contact-company">
                {text("company_label", "Unternehmen / Position")}
              </label>
              <input
                autoComplete="organization"
                className={fieldClassName}
                id="home-contact-company"
                name="Unternehmen"
                type="text"
              />
            </div>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className={labelClassName} htmlFor="home-contact-email">
                {text("email_label", "E-Mail-Adresse *")}
              </label>
              <input
                autoComplete="email"
                className={fieldClassName}
                id="home-contact-email"
                name="E-Mail"
                required
                type="email"
              />
            </div>
            <div>
              <label className={labelClassName} htmlFor="home-contact-phone">
                {text("phone_label", "Telefon / Mobilnummer")}
              </label>
              <input
                autoComplete="tel"
                className={fieldClassName}
                id="home-contact-phone"
                name="Telefon"
                type="tel"
              />
            </div>
          </div>
          <div>
            <label className={labelClassName} htmlFor="home-contact-topic">
              Beratungsbereich *
            </label>
            <select
              className={fieldClassName}
              defaultValue=""
              id="home-contact-topic"
              name="Beratungsbereich"
              required
            >
              <option disabled value="">
                Bitte auswählen
              </option>
              <option>Unternehmensberatung</option>
              <option>Strategische Neuausrichtung</option>
              <option>Restrukturierung</option>
              <option>Unternehmenskauf/-verkauf und Post Merger Integration</option>
              <option>Personalberatung</option>
              <option>Executive Search und Headhunting</option>
              <option>Karriereberatung</option>
            </select>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className={labelClassName} htmlFor="home-contact-request-type">
                Anfrageart *
              </label>
              <select
                className={fieldClassName}
                defaultValue="Erstgespräch"
                id="home-contact-request-type"
                name="Anfrageart"
                required
              >
                <option>Erstgespräch</option>
                <option>Rückruf</option>
              </select>
            </div>
            <div>
              <label className={labelClassName} htmlFor="home-contact-callback-time">
                Gewünschte Rückrufzeit
              </label>
              <input
                className={fieldClassName}
                id="home-contact-callback-time"
                name="Gewünschte Rückrufzeit"
                placeholder="z. B. werktags ab 14 Uhr"
                type="text"
              />
            </div>
          </div>
          <div>
            <label className={labelClassName} htmlFor="home-contact-message">
            {text("message_label", "Mandatsskizze / Anliegen *")}
            </label>
            <textarea
              className={`${fieldClassName} min-h-28 resize-y`}
              id="home-contact-message"
              name="Nachricht"
              placeholder={text("message_placeholder", "Schildern Sie in wenigen Worten Ihr Anliegen.")}
              required
              rows={4}
            />
          </div>
          <PrivacyConsent id="home-contact-privacy" />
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
            className="w-full rounded-lg bg-[#0d1b2a] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1b2d42]"
            disabled={pending}
            type="submit"
          >
          {pending ? "Wird gesendet ..." : text("submit_label", "Anfrage direkt senden")}
          </button>
        </form>
      </section>
    </div>
  );
}
