import Link from "next/link";
import { careerServices } from "@/lib/career-services";

export default function CareerServicesCards({
  className,
}: {
  className: string;
}) {
  return (
    <div className={className}>
      {careerServices.map((service) => (
        <Link
          aria-label={`${service.title} – mehr erfahren`}
          className="group block bg-[#f7f9fb] p-6 shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-navy"
          href={`/personalberatung/karriereberatung/${service.slug}`}
          key={service.number}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded bg-brand-navy font-serif text-lg text-[#e9c176]">
            {service.number}
          </div>
          <h3 className="mt-5 font-serif text-xl font-semibold text-brand-navy">
            {service.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-brand-muted">
            {service.text}
          </p>
          {service.details.map((detail) => (
            <p
              className="mt-3 text-sm leading-relaxed text-brand-muted"
              key={detail}
            >
              {detail}
            </p>
          ))}
          <span className="mt-5 flex items-center gap-2 text-xs font-bold text-[#775a19]">
            {service.label}
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1"
            >
              arrow_forward
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
