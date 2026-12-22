import Image from "next/image";
import { contactOffices } from "@/lib/contact-data";

export default function HomeOfficeLocationsSection() {
  return (
    <section
      aria-labelledby="home-office-locations-title"
      className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center sm:mb-12">
          <h2
            className="font-serif text-3xl font-normal text-brand-slate sm:text-4xl"
            id="home-office-locations-title"
          >
            Nehmen Sie Kontakt zu uns auf
          </h2>
          <span
            aria-hidden="true"
            className="mx-auto mt-5 block h-0.5 w-24 bg-brand-slate"
          />
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {contactOffices.map((office) => (
            <article
              className="flex flex-col border-b-[3px] border-brand-slate bg-white shadow-sm"
              key={office.email}
            >
              <div className="relative h-48 sm:h-52">
                <Image
                  alt={office.imageAlt}
                  className="object-cover"
                  fill
                  sizes="(max-width: 767px) 100vw, 40vw"
                  src={office.image}
                  unoptimized
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-serif text-xl font-semibold text-brand-slate sm:text-2xl">
                  {office.name}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-3 block h-0.5 w-10 bg-brand-slate"
                />
                <address className="mt-5 flex-1 space-y-3 text-sm not-italic text-brand-slate">
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="material-symbols-outlined text-base">
                      call
                    </span>
                    <a
                      className="underline underline-offset-2 hover:text-brand-gold"
                      href={office.phoneHref}
                    >
                      {office.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="material-symbols-outlined text-base">
                      fax
                    </span>
                    <span>{office.fax}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="material-symbols-outlined text-base">
                      mail
                    </span>
                    <a
                      className="break-all underline underline-offset-2 hover:text-brand-gold"
                      href={`mailto:${office.email}`}
                    >
                      {office.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <span aria-hidden="true" className="material-symbols-outlined text-base">
                      location_on
                    </span>
                    <span>
                      <a
                        className="underline underline-offset-2 hover:text-brand-gold"
                        href={office.mapUrl}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {office.address[0]}
                      </a>
                      <br />
                      {office.address[1]}
                    </span>
                  </div>
                </address>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center sm:mt-12">
          <a
            className="inline-flex min-h-11 items-center justify-center bg-brand-navy px-5 py-3 text-xs font-semibold uppercase text-white transition-colors hover:bg-brand-slate"
            href="/kontakt"
          >
            Kontaktieren Sie uns
          </a>
        </div>
      </div>
    </section>
  );
}
