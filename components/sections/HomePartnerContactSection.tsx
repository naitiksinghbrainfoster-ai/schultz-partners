import Image from "next/image";
import { contactPartners } from "@/lib/contact-data";

export default function HomePartnerContactSection() {
  return (
    <section
      aria-labelledby="home-partner-contact-title"
      className="bg-brand-navy px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-100 sm:text-sm">
            Kontaktieren Sie uns
          </p>
          <h2
            className="mt-4 font-serif text-3xl font-semibold leading-tight sm:text-4xl"
            id="home-partner-contact-title"
          >
            Wir freuen uns über Ihre Kontaktaufnahme!
          </h2>
          <span
            aria-hidden="true"
            className="mx-auto mt-5 block h-px w-24 bg-white/80"
          />
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-slate-100 sm:text-base">
            Wir sind eine auf den Mittelstand ausgerichtete
            Unternehmensberatung, die sich auf die Kernelemente des Wandels in
            Unternehmen spezialisiert hat – von der strategischen
            Neuausrichtung und Restrukturierung bis zum Unternehmenskauf und
            -verkauf sowie dem begleitenden Change-Management.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {contactPartners.map((partner) => (
            <article
              className="overflow-hidden bg-white text-brand-slate"
              key={partner.email}
            >
              <div className="relative h-44 sm:h-48">
                <Image
                  alt={partner.imageAlt}
                  className="object-cover object-center"
                  fill
                  sizes="(max-width: 767px) 100vw, 40vw"
                  src={partner.image}
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-serif text-xl font-semibold text-brand-slate sm:text-2xl">
                  {partner.name}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-3 block h-0.5 w-10 bg-brand-slate"
                />
                <p className="mt-5 text-xs font-medium uppercase leading-relaxed text-brand-navy">
                  {partner.focus}
                </p>
                <a
                  className="mt-2 inline-flex items-center gap-2 text-sm text-brand-slate underline underline-offset-2 transition-colors hover:text-brand-gold"
                  href={`mailto:${partner.email}`}
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-base">
                    mail
                  </span>
                  {partner.email}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center sm:mt-12">
          <a
            className="inline-flex min-h-11 items-center justify-center bg-white px-5 py-3 text-xs font-semibold uppercase text-brand-navy transition-colors hover:bg-brand-offwhite"
            href="/senior-partner"
          >
            Mehr über uns erfahren
          </a>
        </div>
      </div>
    </section>
  );
}
