"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { contactFormHref } from "@/lib/contact";

const actions = [
  {
    label: "040 - 85 37 22 26",
    ariaLabel: "Schultz & Partner anrufen",
    href: "tel:+494085372226",
    icon: "call",
  },
  {
    label: "WhatsApp",
    ariaLabel: "WhatsApp an Schultz & Partner schreiben",
    href: "https://wa.me/4917620727525",
    icon: "whatsapp",
  },
  {
    label: "info@schultz-partners.de",
    ariaLabel: "Kontaktformular öffnen",
    href: contactFormHref("info@schultz-partners.de"),
    icon: "mail",
  },
  {
    label: "Stellenanzeigen",
    ariaLabel: "Stellenanzeigen",
    href: "/ueber-uns/stellenanzeigen/",
    icon: "edit_document",
  },
] as const;

function ActionIcon({ name }: { name: (typeof actions)[number]["icon"] }) {
  if (name === "call") {
    return (
      <svg aria-hidden="true" className="block h-7 w-7" viewBox="0 0 24 24">
        <path
          d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.56.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.56 1 1 0 0 1-.25 1.02z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (name === "whatsapp") {
    return (
      <svg aria-hidden="true" className="block h-7 w-7" viewBox="0 0 32 32">
        <path
          d="M16 2.5a13.5 13.5 0 0 0-11.6 20.4L2.7 29.5l6.8-1.8A13.5 13.5 0 1 0 16 2.5Z"
          fill="#25D366"
        />
        <path
          d="M21.1 17.3c-.3-.2-2-.9-2.3-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.8-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1.1-1.1 2.6s1.1 3.1 1.3 3.3c.2.2 2.2 3.5 5.5 4.8.8.3 1.3.5 1.8.6.8.2 1.4.2 1.9.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z"
          fill="#fff"
        />
      </svg>
    );
  }

  if (name === "mail") {
    return (
      <svg
        aria-hidden="true"
        className="block h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
        viewBox="0 0 24 24"
      >
        <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" />
        <path d="m3.5 6.5 8.5 6.25 8.5-6.25" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="block h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
    >
      <path d="M6 3.5h8l5 5v7" />
      <path d="M14 3.5v5h5M6 3.5v17h5" />
      <path d="m14 18 5-5 3 3-5 5-4 1 1-4Z" />
    </svg>
  );
}

export default function ContactQuickActions() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [emailCopyStatus, setEmailCopyStatus] = useState<
    "idle" | "copied" | "failed"
  >("idle");

  if (pathname.startsWith("/admin")) {
    return null;
  }

  async function copyEmailAddress() {
    try {
      await navigator.clipboard.writeText("info@schultz-partners.de");
      setEmailCopyStatus("copied");
    } catch (error) {
      console.error("Could not copy the contact email address.", error);
      setEmailCopyStatus("failed");
    }
  }

  return (
    <nav
      aria-label="Schnellkontakt"
      className="fixed left-0 top-1/4 z-[10000] flex flex-col items-start gap-4"
    >
      <button
        aria-controls="quick-contact-actions"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Schnellkontakt schließen" : "Schnellkontakt öffnen"}
        className="relative flex h-[52px] w-12 items-center justify-center bg-brand-navy text-white shadow-md after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:bg-[#aebbc2] after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold md:hidden"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        {isOpen ? (
          <svg aria-hidden="true" className="block h-6 w-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        ) : (
          <svg aria-hidden="true" className="block h-6 w-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>
      <div
        className={`flex-col items-start gap-4 ${isOpen ? "flex" : "hidden"} md:flex`}
        id="quick-contact-actions"
      >
        {actions.map((action) => {
          if (action.icon === "mail") {
            return (
              <div
                className="group relative flex h-[52px] w-[min(100vw,320px)] overflow-hidden bg-brand-navy text-white shadow-md transition-[width,background-color] duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:bg-[#aebbc2] after:content-[''] md:w-12 md:hover:w-[320px] md:hover:bg-brand-slate md:focus-within:w-[320px] md:focus-within:bg-brand-slate"
                key={action.icon}
              >
                <a
                  aria-label={action.ariaLabel}
                  className="grid h-full w-12 shrink-0 place-items-center bg-brand-navy text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold"
                  href={action.href}
                  onClick={() => setIsOpen(false)}
                >
                  <ActionIcon name={action.icon} />
                </a>
                <span className="flex min-w-0 flex-1 select-text cursor-text items-center whitespace-nowrap px-4 text-sm font-medium opacity-100 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                  {action.label}
                </span>
                <button
                  aria-label={
                    emailCopyStatus === "copied"
                      ? "E-Mail-Adresse kopiert"
                      : emailCopyStatus === "failed"
                        ? "E-Mail-Adresse konnte nicht kopiert werden"
                        : "E-Mail-Adresse kopieren"
                  }
                  className="relative z-10 grid h-full w-10 shrink-0 place-items-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold"
                  onClick={copyEmailAddress}
                  title={
                    emailCopyStatus === "copied"
                      ? "E-Mail-Adresse kopiert"
                      : emailCopyStatus === "failed"
                        ? "Kopieren fehlgeschlagen"
                        : "E-Mail-Adresse kopieren"
                  }
                  type="button"
                >
                  {emailCopyStatus === "copied" ? (
                    <svg aria-hidden="true" className="block h-5 w-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  ) : (
                    <svg aria-hidden="true" className="block h-5 w-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                      <rect x="8" y="8" width="12" height="12" rx="2" />
                      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                    </svg>
                  )}
                </button>
                <span aria-live="polite" className="sr-only">
                  {emailCopyStatus === "copied"
                    ? "E-Mail-Adresse kopiert"
                    : emailCopyStatus === "failed"
                      ? "E-Mail-Adresse konnte nicht kopiert werden"
                      : ""}
                </span>
              </div>
            );
          }

          return (
            <a
              aria-label={action.ariaLabel}
              className="group relative flex h-[52px] w-[220px] overflow-hidden bg-brand-navy text-white shadow-md transition-[width,background-color] duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:bg-[#aebbc2] after:content-[''] md:w-12 md:hover:w-[270px] md:hover:bg-brand-slate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold md:focus-visible:w-[270px] md:focus-visible:bg-brand-slate"
              href={action.href}
              key={action.icon}
              onClick={() => setIsOpen(false)}
              rel={action.icon === "whatsapp" ? "noopener noreferrer" : undefined}
              target={action.icon === "whatsapp" ? "_blank" : undefined}
              title={action.label}
            >
              <span className="grid h-full w-12 shrink-0 place-items-center bg-brand-navy">
                <ActionIcon name={action.icon} />
              </span>
              <span className="flex min-w-0 flex-1 items-center whitespace-nowrap px-4 text-sm font-medium opacity-100 underline underline-offset-2 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                {action.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
