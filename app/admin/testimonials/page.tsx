import Link from "next/link";
import { requireAdminPage } from "@/lib/admin-auth";
import {
  getCareerTestimonialsErrorMessage,
  type CareerTestimonial,
} from "@/lib/career-testimonials";
import AdminShell from "../AdminShell";
import CareerTestimonialsSection from "../CareerTestimonialsSection";
import { getAdminLanguage } from "@/lib/admin-language-server";
import { translateAdminText } from "@/lib/admin-language";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const language = await getAdminLanguage();
  const { supabase, user } = await requireAdminPage();
  const { data, error } = await supabase
    .from("career_testimonials")
    .select("id, quote, attribution, service, is_published, sort_order")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  return (
    <AdminShell testimonialsActive section="Career testimonials" userEmail={user.email}>
      <div className="space-y-7">
        <div>
          <Link
            className="text-xs font-medium text-brand-muted hover:text-brand-navy"
            href="/admin"
          >
            ← {translateAdminText(language, "Admin overview")}
          </Link>
          <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
            {translateAdminText(language, "Careers workspace")}
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
            {translateAdminText(language, "Manage career testimonials")}
          </h1>
          <p className="mt-2 text-sm leading-6 text-brand-muted">
            {translateAdminText(language, "Add, edit, publish, or remove testimonials shown on the Karriereberatung page.")}
          </p>
        </div>
        <CareerTestimonialsSection
          error={error ? getCareerTestimonialsErrorMessage(error) : null}
          language={language}
          testimonials={(data ?? []) as CareerTestimonial[]}
        />
      </div>
    </AdminShell>
  );
}
