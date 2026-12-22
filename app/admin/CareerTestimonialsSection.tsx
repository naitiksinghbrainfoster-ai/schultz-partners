import type { CareerTestimonial } from "@/lib/career-testimonials";
import CareerTestimonialForm from "./CareerTestimonialForm";
import {
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

export default function CareerTestimonialsSection({
  testimonials,
  error,
  language,
}: {
  testimonials: CareerTestimonial[];
  error: string | null;
  language: AdminLanguage;
}) {
  const nextSortOrder =
    Math.max(0, ...testimonials.map((testimonial) => testimonial.sort_order)) +
    10;

  return (
    <section>
      <div className="mb-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
          Karriereberatung
        </p>
        <h2 className="mt-1 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
          {translateAdminText(language, "Testimonials")}
        </h2>
        <p className="mt-1 text-sm text-brand-muted">
          {translateAdminText(language, "Published testimonials appear in the Karriereberatung carousel.")}
        </p>
      </div>
      {error ? (
        <p className="rounded-sm border border-red-200 bg-red-50 p-5 text-sm text-red-800">
          {translateAdminText(language, "Could not load testimonials:")} {error}
        </p>
      ) : (
        <div className="space-y-3">
          <details className="group rounded-sm border border-brand-border bg-white shadow-[0_2px_8px_rgba(10,25,47,0.03)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 marker:hidden">
              <span>
                <span className="block font-serif text-lg font-semibold text-brand-navy">
                  {translateAdminText(language, "Add a testimonial")}
                </span>
                <span className="mt-0.5 block text-xs text-brand-muted">
                  {translateAdminText(language, "Add a quote and choose whether it appears on the website.")}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-xl text-brand-gold transition-transform group-open:rotate-45"
              >
                add
              </span>
            </summary>
            <div className="border-t border-brand-border p-4 sm:p-5">
              <CareerTestimonialForm language={language} nextSortOrder={nextSortOrder} />
            </div>
          </details>
          {testimonials.map((testimonial) => (
            <details
              className="group rounded-sm border border-brand-border bg-white shadow-[0_2px_8px_rgba(10,25,47,0.03)]"
              key={testimonial.id}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 marker:hidden">
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-brand-navy">
                    {testimonial.attribution}
                  </span>
                  <span className="mt-1 block truncate text-xs text-brand-muted">
                    {testimonial.quote}
                  </span>
                </span>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                    testimonial.is_published
                      ? "bg-emerald-50 text-emerald-800"
                      : "bg-amber-50 text-amber-800"
                  }`}
                >
                  {translateAdminText(language, testimonial.is_published ? "Published" : "Draft")}
                </span>
              </summary>
              <div className="border-t border-brand-border p-4 sm:p-5">
                <CareerTestimonialForm language={language} testimonial={testimonial} />
              </div>
            </details>
          ))}
        </div>
      )}
    </section>
  );
}
