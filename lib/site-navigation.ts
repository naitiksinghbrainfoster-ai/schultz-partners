export type MenuLink = {
  label: string;
  href: string;
  children?: MenuLink[];
};

export type MenuGroup = {
  id: string;
  label: string;
  href: string;
  overviewLabel?: string;
  links: MenuLink[];
};

export const headerMenuGroups: MenuGroup[] = [
  {
    id: "unternehmensberatung",
    label: "Unternehmensberatung",
    href: "/unternehmensberatung",
    links: [
      {
        label: "Strategieberatung & operative Umsetzung",
        href: "/unternehmensberatung/strategieberatung-operative-umsetzung",
      },
      {
        label: "Restrukturierungsberatung",
        href: "/unternehmensberatung/restrukturierungsberatung/",
      },
      {
        label: "Post Merger Integration",
        href: "/unternehmensberatung/post-merger-integration",
        children: [
          {
            label: "Post Merger Integration Phasenmodell nach Schultz & Partner",
            href: "/unternehmensberatung/post-merger-integration/post-merger-integration-phasenmodell-nach-schultz-partner",
          },
        ],
      },
    ],
  },
  {
    id: "personalberatung",
    label: "Personalberatung",
    href: "/personalberatung",
    links: [
      {
        label: "Headhunter",
        href: "/personalberatung/headhunter",
        children: [
          {
            label: "Headhunter Bremen",
            href: "/personalberatung/headhunter/headhunter-bremen",
          },
          {
            label: "Headhunter Hamburg",
            href: "/personalberatung/headhunter/headhunter-hamburg",
          },
        ],
      },
      {
        label: "Executive Search",
        href: "/personalberatung/executive-search",
      },
      {
        label: "HR-Management",
        href: "/personalberatung/hr-management",
      },
    ],
  },
  {
    id: "karriereberatung",
    label: "Karriereberatung",
    href: "/personalberatung/karriereberatung",
    overviewLabel: "Karriereberatung / Coaching",
    links: [
      {
        label: "Belohnungsmatrix in der Karriereberatung nach Schultz & Partner",
        href: "/personalberatung/karriereberatung/belohnungsmatrix-in-der-karriereberatung-nach-schultz-partner",
      },
    ],
  },
  {
    id: "ueber-uns",
    label: "Über uns",
    href: "/#12-unsere-haltung",
    overviewLabel: "Über Schultz & Partner",
    links: [
      {
        label: "Blog",
        href: "/ueber-uns/blog",
      },
      {
        label: "Philosophie",
        href: "/philosophie",
      },
      {
        label: "Senior Partner",
        href: "/senior-partner",
      },
      {
        label: "Stellenanzeigen",
        href: "/ueber-uns/stellenanzeigen",
      },
    ],
  },
];

function getMenuLinkPaths(links: MenuLink[]): string[] {
  return links.flatMap((link) => [
    link.href,
    ...(link.children ? getMenuLinkPaths(link.children) : []),
  ]);
}

export function getDefaultHeaderMenuParent(pagePath: string) {
  const candidates = headerMenuGroups.flatMap((menu) =>
    [menu.href, ...getMenuLinkPaths(menu.links)]
      .map((href) => href.split("#", 1)[0].replace(/\/+$/, ""))
      .filter(
        (path) =>
          path.length > 1 &&
          (pagePath === path || pagePath.startsWith(`${path}/`)),
      )
      .map((path) => ({ id: menu.id, path })),
  );

  candidates.sort((left, right) => right.path.length - left.path.length);
  return candidates[0]?.id ?? headerMenuGroups[0].id;
}

export const footerMenuItems = [
  {
    id: "service.0",
    label: "Personalberatung",
    href: "/personalberatung/hr-management",
  },
  {
    id: "service.1",
    label: "Karriereberatung & Coaching",
    href: "/personalberatung/karriereberatung",
  },
  {
    id: "service.2",
    label: "Executive Search / Headhunting",
    href: "/personalberatung#headhunting",
  },
  {
    id: "service.3",
    label: "Strategische Neuausrichtung",
    href: "/unternehmensberatung/strategieberatung-operative-umsetzung",
  },
  {
    id: "service.4",
    label: "Restrukturierung",
    href: "/unternehmensberatung/restrukturierungsberatung/",
  },
  {
    id: "service.5",
    label: "Post Merger Integration (PMI)",
    href: "/unternehmensberatung/post-merger-integration",
  },
] as const;
