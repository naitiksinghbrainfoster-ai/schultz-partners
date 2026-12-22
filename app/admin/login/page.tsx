"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { signIn, type AdminActionState } from "../actions";
import AdminLanguageToggle from "../AdminLanguageToggle";
import {
  ADMIN_LANGUAGE_COOKIE,
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

const initialState: AdminActionState = { message: "", success: false };

export default function AdminLoginPage() {
  const [state, action, pending] = useActionState(signIn, initialState);
  const [language, setLanguage] = useState<AdminLanguage>("de");

  useEffect(() => {
    const storedLanguage = document.cookie
      .split("; ")
      .find((cookie) => cookie.startsWith(`${ADMIN_LANGUAGE_COOKIE}=`))
      ?.split("=")[1];
    setLanguage(storedLanguage === "en" ? "en" : "de");
  }, []);

  return (
    <main className="min-h-screen bg-[#f7f7f5] lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden min-h-screen overflow-hidden bg-brand-navy text-white lg:flex lg:flex-col lg:justify-between lg:px-14 lg:py-12 xl:px-20">
        <div className="absolute -right-36 -top-32 h-[34rem] w-[34rem] rounded-full border border-brand-gold/15" />
        <div className="absolute -right-20 -top-16 h-[27rem] w-[27rem] rounded-full border border-brand-gold/10" />
        <Link className="relative z-10 inline-flex items-center gap-3" href="/">
          <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-brand-gold/60 font-serif text-sm font-semibold text-brand-goldlight">
            S&amp;P
          </span>
          <span>
            <span className="block font-serif text-base font-semibold">Schultz &amp; Partner</span>
            <span className="mt-0.5 block text-[10px] uppercase tracking-[0.18em] text-slate-400">
              {translateAdminText(language, "Website administration")}
            </span>
          </span>
        </Link>

        <div className="relative z-10 max-w-xl py-16">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-goldlight">
            {translateAdminText(language, "Content management workspace")}
          </p>
          <h1 className="mt-5 font-serif text-4xl font-medium leading-tight xl:text-5xl">
            {translateAdminText(language, "A considered space for your digital presence.")}
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300">
            {translateAdminText(language, "Sign in to manage your website content, publish articles, and keep your brand experience up to date.")}
          </p>
          <div className="mt-10 flex items-center gap-3 text-xs text-slate-300">
            <span className="h-px w-9 bg-brand-gold" />
            Hanseatische Klarheit. Strategische Exzellenz.
          </div>
        </div>

        <p className="relative z-10 text-[10px] uppercase tracking-[0.16em] text-slate-500">
          {translateAdminText(language, "Secure administrator access")}
        </p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <Link
            className="inline-flex items-center gap-3 lg:hidden"
            href="/"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-brand-gold/60 bg-brand-navy font-serif text-xs font-semibold text-brand-goldlight">
              S&amp;P
            </span>
            <span className="font-serif text-base font-semibold text-brand-navy">
              Schultz &amp; Partner
            </span>
          </Link>
          <div className="mt-9 rounded-sm border border-brand-border bg-white p-7 shadow-[0_12px_36px_rgba(10,25,47,0.07)] sm:p-9 lg:mt-0">
            <div className="mb-5 flex justify-end">
              <AdminLanguageToggle
                language={language}
                onLanguageChange={setLanguage}
              />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
              {translateAdminText(language, "Administrator sign in")}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-navy">
              {translateAdminText(language, "Welcome back")}
            </h2>
            <p className="mt-2 text-sm leading-6 text-brand-muted">
              {translateAdminText(language, "Use your authorized account to access the website workspace.")}
            </p>

            <form action={action} className="mt-8 space-y-5">
              <div>
                <label
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-brand-slate"
                  htmlFor="admin-email"
                >
                  {translateAdminText(language, "Email address")}
                </label>
                <input
                  autoComplete="email"
                  className="w-full rounded-sm border border-brand-border bg-brand-cream px-3.5 py-3 text-sm text-brand-slate outline-none transition focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
                  id="admin-email"
                  name="email"
                  required
                  type="email"
                />
              </div>
              <div>
                <label
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-brand-slate"
                  htmlFor="admin-password"
                >
                  {translateAdminText(language, "Password")}
                </label>
                <input
                  autoComplete="current-password"
                  className="w-full rounded-sm border border-brand-border bg-brand-cream px-3.5 py-3 text-sm text-brand-slate outline-none transition focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
                  id="admin-password"
                  name="password"
                  required
                  type="password"
                />
              </div>
              {state.message && (
                <p
                  aria-live="polite"
                  className="rounded-sm border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800"
                  role="alert"
                >
                  {translateAdminText(language, state.message)}
                </p>
              )}
              <button
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-brand-navy px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand-slate disabled:cursor-wait disabled:opacity-60"
                disabled={pending}
                type="submit"
              >
                {pending ? translateAdminText(language, "Signing in...") : translateAdminText(language, "Sign in securely")}
                <span aria-hidden="true" className="material-symbols-outlined text-base text-brand-goldlight">
                  arrow_forward
                </span>
              </button>
            </form>

            <div className="mt-7 border-t border-brand-border pt-5">
              <Link
                className="text-xs font-medium text-brand-muted transition-colors hover:text-brand-navy"
                href="/"
              >
                ← {translateAdminText(language, "Back to website")}
              </Link>
            </div>
          </div>
          <p className="mt-5 text-center text-[10px] uppercase tracking-[0.12em] text-brand-muted">
            {translateAdminText(language, "Access restricted to authorized administrators")}
          </p>
        </div>
      </section>
    </main>
  );
}
