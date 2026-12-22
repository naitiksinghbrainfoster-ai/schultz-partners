import type { Metadata } from "next";

const siteOrigin = "https://www.schultz-partners.de";

type PageUrlPair = {
  de: string;
  en?: string;
};

export const hreflangPageUrls: Record<string, PageUrlPair> = {
  "/": { de: "/" },
  "/kontakt": { de: "/kontakt" },
  "/kontakt/datenschutz": { de: "/kontakt/datenschutz" },
  "/kontakt/impressum": { de: "/kontakt/impressum" },
  "/personalberatung": { de: "/personalberatung" },
  "/personalberatung/executive-search": {
    de: "/personalberatung/executive-search",
  },
  "/personalberatung/headhunter": {
    de: "/personalberatung/headhunter",
  },
  "/personalberatung/headhunter/headhunter-bremen": {
    de: "/personalberatung/headhunter/headhunter-bremen",
  },
  "/personalberatung/headhunter/headhunter-hamburg": {
    de: "/personalberatung/headhunter/headhunter-hamburg",
  },
  "/personalberatung/hr-management": {
    de: "/personalberatung/hr-management",
  },
  "/personalberatung/karriereberatung": {
    de: "/personalberatung/karriereberatung",
  },
  "/personalberatung/karriereberatung/belohnungsmatrix-in-der-karriereberatung-nach-schultz-partner":
    {
      de: "/personalberatung/karriereberatung/belohnungsmatrix-in-der-karriereberatung-nach-schultz-partner",
    },
  "/personalberatung/karriereberatung/bewerbungsberatung-bewerbungstraining": {
    de: "/personalberatung/karriereberatung/bewerbungsberatung-bewerbungstraining",
  },
  "/personalberatung/karriereberatung/interview-training-vorstellungsgespraech":
    {
      de: "/personalberatung/karriereberatung/interview-training-vorstellungsgespraech",
    },
  "/personalberatung/karriereberatung/karriereberatung-berufliche-neuorientierung":
    {
      de: "/personalberatung/karriereberatung/karriereberatung-berufliche-neuorientierung",
    },
  "/personalberatung/karriereberatung/karrierecoaching-on-the-job": {
    de: "/personalberatung/karriereberatung/karrierecoaching-on-the-job",
  },
  "/unternehmensberatung": { de: "/unternehmensberatung" },
  "/unternehmensberatung/post-merger-integration": {
    de: "/unternehmensberatung/post-merger-integration",
  },
  "/unternehmensberatung/post-merger-integration/post-merger-integration-phasenmodell-nach-schultz-partner":
    {
      de: "/unternehmensberatung/post-merger-integration/post-merger-integration-phasenmodell-nach-schultz-partner",
    },
  "/unternehmensberatung/restrukturierungsberatung": {
    de: "/unternehmensberatung/restrukturierungsberatung",
  },
  "/unternehmensberatung/strategieberatung-operative-umsetzung": {
    de: "/unternehmensberatung/strategieberatung-operative-umsetzung",
  },
  "/unternehmensberatung/strategieberatung-operative-umsetzung/interimmanagement-ausgewaehlte-projekte":
    {
      de: "/unternehmensberatung/strategieberatung-operative-umsetzung/interimmanagement-ausgewaehlte-projekte",
    },
  "/ueber-uns/blog": { de: "/ueber-uns/blog" },
  "/ueber-uns/stellenanzeigen": { de: "/ueber-uns/stellenanzeigen" },
  "/ueber-uns/stellenanzeigen/bewerben": {
    de: "/ueber-uns/stellenanzeigen/bewerben",
  },
  "/philosophie": { de: "/philosophie" },
  "/referenzen": { de: "/referenzen" },
  "/senior-partner": { de: "/senior-partner" },
};

const dynamicPageUrlPairs: {
  pattern: RegExp;
  urls: PageUrlPair;
}[] = [
  {
    pattern: /^\/ueber-uns\/blog\/(?:detail\/)?[^/]+$/,
    urls: { de: "/ueber-uns/blog/detail/[slug]" },
  },
  {
    pattern: /^\/ueber-uns\/stellenanzeigen\/[^/]+$/,
    urls: { de: "/ueber-uns/stellenanzeigen/[slug]" },
  },
  {
    pattern: /^\/ueber-uns\/stellenanzeigen\/detail\/[^/]+$/,
    urls: { de: "/ueber-uns/stellenanzeigen/detail/[slug]" },
  },
];

function normalizePathname(pathname: string) {
  const withoutTrailingSlash = pathname.replace(/\/+$/, "");
  return withoutTrailingSlash || "/";
}

function withTrailingSlash(pathname: string) {
  const normalized = normalizePathname(pathname);
  return normalized === "/" ? "/" : `${normalized}/`;
}

export function getAbsoluteSiteUrl(pathname: string) {
  return new URL(withTrailingSlash(pathname), siteOrigin).toString();
}

function resolvePageUrls(pathname: string): PageUrlPair | undefined {
  const normalizedPath = normalizePathname(pathname);
  const staticUrls = Object.values(hreflangPageUrls).find(
    ({ de, en }) =>
      normalizePathname(de) === normalizedPath ||
      (en !== undefined && normalizePathname(en) === normalizedPath),
  );
  if (staticUrls) {
    return staticUrls;
  }

  const dynamicMatch = dynamicPageUrlPairs.find(({ pattern }) =>
    pattern.test(normalizedPath),
  );
  if (!dynamicMatch) {
    return undefined;
  }

  const dynamicSlug = normalizedPath.split("/").pop();
  return {
    de: dynamicMatch.urls.de.replace("[slug]", dynamicSlug ?? ""),
    ...(dynamicMatch.urls.en
      ? {
          en: dynamicMatch.urls.en.replace("[slug]", dynamicSlug ?? ""),
        }
      : {}),
  };
}

export function getHreflangAlternates(pathname: string): Metadata["alternates"] {
  const requestUrl = new URL(pathname, siteOrigin);
  const normalizedPath = normalizePathname(requestUrl.pathname);
  const pageUrls = resolvePageUrls(normalizedPath);

  if (!pageUrls) {
    throw new Error(`Missing hreflang URL mapping for route: ${pathname}`);
  }

  if (
    pageUrls.en &&
    normalizePathname(pageUrls.de) === normalizePathname(pageUrls.en)
  ) {
    throw new Error(`German and English hreflang URLs must differ: ${pathname}`);
  }

  const currentLanguage =
    pageUrls.en &&
    normalizePathname(pageUrls.en) === normalizedPath
      ? "en"
      : "de";
  const canonicalPath = currentLanguage === "en" ? pageUrls.en : pageUrls.de;
  const query = requestUrl.search;
  const absoluteUrl = (path: string) =>
    new URL(`${withTrailingSlash(path)}${query}`, siteOrigin).toString();
  const languages: Record<string, string> = {
    "de-DE": absoluteUrl(pageUrls.de),
  };

  if (pageUrls.en) {
    languages.en = absoluteUrl(pageUrls.en);
  }

  if (normalizePathname(pageUrls.de) === "/") {
    languages["x-default"] = new URL("/", siteOrigin).toString();
  }

  return {
    canonical: absoluteUrl(canonicalPath ?? pageUrls.de),
    languages,
  };
}

export function withHreflang(
  pathname: string,
  metadata: Metadata,
): Metadata {
  return {
    ...metadata,
    alternates: getHreflangAlternates(pathname),
  };
}
