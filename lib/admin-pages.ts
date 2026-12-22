export type AdminPageItem = {
  id: string;
  label: string;
  path: string;
};

export type AdminPageGroup = {
  id: string;
  label: string;
  icon: string;
  pages: AdminPageItem[];
};

export const homeAdminPageItem: AdminPageItem = {
  id: "home",
  label: "Startseite",
  path: "/",
};

export const adminPageGroups: AdminPageGroup[] = [
  {
    id: "company",
    label: "Unternehmen",
    icon: "apartment",
    pages: [
      { id: "philosophie", label: "Philosophie", path: "/philosophie" },
      { id: "referenzen", label: "Referenzen", path: "/referenzen" },
      { id: "senior-partner", label: "Senior Partner", path: "/senior-partner" },
      { id: "kontakt", label: "Kontakt", path: "/kontakt" },
    ],
  },
  {
    id: "unternehmensberatung",
    label: "Unternehmensberatung",
    icon: "business_center",
    pages: [
      {
        id: "unternehmensberatung-home",
        label: "Alle Bereiche",
        path: "/unternehmensberatung",
      },
      {
        id: "strategieberatung",
        label: "Strategieberatung & operative Umsetzung",
        path: "/unternehmensberatung/strategieberatung-operative-umsetzung",
      },
      {
        id: "restrukturierung",
        label: "Restrukturierungsberatung",
        path: "/unternehmensberatung/restrukturierungsberatung",
      },
      {
        id: "post-merger-integration",
        label: "Post Merger Integration",
        path: "/unternehmensberatung/post-merger-integration",
      },
      {
        id: "pmi-phasenmodell",
        label: "Post Merger Integration Phasenmodell",
        path: "/unternehmensberatung/post-merger-integration/post-merger-integration-phasenmodell-nach-schultz-partner",
      },
    ],
  },
  {
    id: "personalberatung",
    label: "Personalberatung",
    icon: "groups",
    pages: [
      {
        id: "personalberatung-home",
        label: "Alle Bereiche",
        path: "/personalberatung",
      },
      {
        id: "executive-search",
        label: "Executive Search",
        path: "/personalberatung/executive-search",
      },
      {
        id: "headhunter",
        label: "Headhunter",
        path: "/personalberatung/headhunter",
      },
      {
        id: "headhunter-hamburg",
        label: "Headhunter Hamburg",
        path: "/personalberatung/headhunter/headhunter-hamburg",
      },
      {
        id: "headhunter-bremen",
        label: "Headhunter Bremen",
        path: "/personalberatung/headhunter/headhunter-bremen",
      },
      {
        id: "hr-management",
        label: "HR Management",
        path: "/personalberatung/hr-management",
      },
      {
        id: "karriereberatung",
        label: "Karriereberatung / Coaching",
        path: "/personalberatung/karriereberatung",
      },
      {
        id: "belohnungsmatrix",
        label: "Belohnungsmatrix",
        path: "/personalberatung/karriereberatung/belohnungsmatrix-in-der-karriereberatung-nach-schultz-partner",
      },
    ],
  },
];

export const blogAdminMenuItem: AdminPageItem = {
  id: "blog",
  label: "Blogbeiträge",
  path: "/ueber-uns/blog",
};

export const allAdminPageItems = [
  homeAdminPageItem,
  ...adminPageGroups.flatMap((group) => group.pages),
];

export const additionalAdminPageItems: AdminPageItem[] = [
  { id: "datenschutz", label: "Datenschutz", path: "/kontakt/datenschutz" },
  { id: "impressum", label: "Impressum", path: "/kontakt/impressum" },
  {
    id: "berufliche-neuorientierung",
    label: "Berufliche Neuorientierung",
    path: "/personalberatung/karriereberatung/berufliche-neuorientierung",
  },
  {
    id: "bewerbungsberatung",
    label: "Bewerbungsberatung & Bewerbungstraining",
    path: "/personalberatung/karriereberatung/bewerbungsberatung-bewerbungstraining",
  },
  {
    id: "interview-training",
    label: "Interview-Training",
    path: "/personalberatung/karriereberatung/interview-training-vorstellungsgespraech",
  },
  {
    id: "karriereberatung-neuorientierung",
    label: "Karriereberatung und Neuorientierung",
    path: "/personalberatung/karriereberatung/karriereberatung-berufliche-neuorientierung",
  },
  {
    id: "karrierecoaching",
    label: "Karrierecoaching on the Job",
    path: "/personalberatung/karriereberatung/karrierecoaching-on-the-job",
  },
  {
    id: "blog-overview",
    label: "Blog-Übersicht",
    path: "/ueber-uns/blog",
  },
  {
    id: "job-overview",
    label: "Stellenanzeigen-Übersicht",
    path: "/ueber-uns/stellenanzeigen",
  },
  {
    id: "job-application",
    label: "Bewerbungsformular",
    path: "/ueber-uns/stellenanzeigen/bewerben",
  },
  {
    id: "interimmanagement-projects",
    label: "Interimmanagement – Ausgewählte Projekte",
    path: "/unternehmensberatung/strategieberatung-operative-umsetzung/interimmanagement-ausgewaehlte-projekte",
  },
  {
    id: "ki-beratung-kaufmaennische-bereiche",
    label: "KI-Beratung für kaufmännische Bereiche",
    path: "/unternehmensberatung/ki-beratung-kaufmaennische-bereiche",
  },
];

export const allWebsitePageItems = [
  ...allAdminPageItems,
  ...additionalAdminPageItems,
];
