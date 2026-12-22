const existingLeiterSlug = "leiter-personalmanagement";
const requestedLeiterSlug = "leiter-leiterin-personalmanagement-mwd";

export function getJobPostHref(slug: string) {
  if (slug === existingLeiterSlug || slug === requestedLeiterSlug) {
    return "/ueber-uns/stellenanzeigen/detail/leiter-leiterin-personalmanagement-mwd/";
  }

  return `/ueber-uns/stellenanzeigen/${slug}`;
}

export function getJobPostLookupSlug(slug: string) {
  return slug === requestedLeiterSlug ? existingLeiterSlug : slug;
}
