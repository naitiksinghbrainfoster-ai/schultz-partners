"use client";

import { useActionState } from "react";
import type { CareerTestimonial } from "@/lib/career-testimonials";
import {
  deleteCareerTestimonial,
  saveCareerTestimonial,
  type CareerTestimonialActionState,
} from "./testimonials/actions";
import {
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

const initialState: CareerTestimonialActionState = {
  message: "",
  success: false,
};

export default function CareerTestimonialForm({
  testimonial,
  nextSortOrder = 10,
  language = "de",
}: {
  testimonial?: CareerTestimonial;
  nextSortOrder?: number;
  language?: AdminLanguage;
}) {
  const [state, action, pending] = useActionState(
    saveCareerTestimonial,
    initialState,
  );
  const [deleteState, deleteAction, deletePending] = useActionState(
    deleteCareerTestimonial,
    initialState,
  );
  const deleteFormId = `delete-testimonial-${testimonial?.id ?? "new"}`;

  return (
    <>
      <form
        action={action}
        className="grid gap-4 rounded-sm border border-brand-border bg-white p-5"
      >
        <input name="id" type="hidden" value={testimonial?.id ?? ""} />
        <div>
          <label
            className="mb-1.5 block text-xs font-semibold text-[#44474c]"
            htmlFor={`testimonial-quote-${testimonial?.id ?? "new"}`}
          >
            {translateAdminText(language, "Testimonial")}
          </label>
          <textarea
            className="min-h-32 w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm leading-relaxed text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            defaultValue={testimonial?.quote ?? ""}
            id={`testimonial-quote-${testimonial?.id ?? "new"}`}
            maxLength={5000}
            name="quote"
            required
            rows={5}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              className="mb-1.5 block text-xs font-semibold text-[#44474c]"
              htmlFor={`testimonial-attribution-${testimonial?.id ?? "new"}`}
            >
              {translateAdminText(language, "Attribution")}
            </label>
            <input
              className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={testimonial?.attribution ?? ""}
              id={`testimonial-attribution-${testimonial?.id ?? "new"}`}
              maxLength={250}
              name="attribution"
              required
            />
          </div>
          <div>
            <label
              className="mb-1.5 block text-xs font-semibold text-[#44474c]"
              htmlFor={`testimonial-service-${testimonial?.id ?? "new"}`}
            >
              {translateAdminText(language, "Service label (optional)")}
            </label>
            <input
              className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={testimonial?.service ?? ""}
              id={`testimonial-service-${testimonial?.id ?? "new"}`}
              maxLength={250}
              name="service"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="flex items-center gap-2 text-sm text-[#44474c]">
            <input
              defaultChecked={testimonial?.is_published ?? true}
              name="is_published"
              type="checkbox"
            />
            {translateAdminText(language, "Published on the website")}
          </label>
          <label className="flex items-center gap-2 text-xs font-semibold text-[#44474c]">
            {translateAdminText(language, "Sort order")}
            <input
              className="w-24 rounded-sm border border-brand-border px-2 py-1.5 text-sm"
              defaultValue={testimonial?.sort_order ?? nextSortOrder}
              min={0}
              name="sort_order"
              required
              type="number"
            />
          </label>
        </div>
        {state.message && (
          <p
            aria-live="polite"
            className={`rounded-sm px-3 py-2 text-sm ${
              state.success ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
            }`}
            role={state.success ? "status" : "alert"}
          >
            {translateAdminText(language, state.message)}
          </p>
        )}
        {deleteState.message && (
          <p
            aria-live="polite"
            className={`rounded-sm px-3 py-2 text-sm ${
              deleteState.success
                ? "bg-green-50 text-green-800"
                : "bg-red-50 text-red-800"
            }`}
            role={deleteState.success ? "status" : "alert"}
          >
            {translateAdminText(language, deleteState.message)}
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <button
            className="rounded-sm bg-brand-navy px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate disabled:opacity-60"
            disabled={pending}
            type="submit"
          >
            {pending
              ? translateAdminText(language, "Saving...")
              : testimonial
                ? translateAdminText(language, "Save testimonial")
                : translateAdminText(language, "Add testimonial")}
          </button>
          {testimonial && (
            <button
              className="ml-auto self-center text-xs font-semibold text-red-700 underline underline-offset-4 disabled:opacity-60"
              disabled={deletePending}
              form={deleteFormId}
              formNoValidate
              type="submit"
            >
              {deletePending ? translateAdminText(language, "Deleting...") : translateAdminText(language, "Delete")}
            </button>
          )}
        </div>
      </form>
      {testimonial && (
        <form action={deleteAction} className="hidden" id={deleteFormId}>
          <input name="id" type="hidden" value={testimonial.id} />
        </form>
      )}
    </>
  );
}
