"use client";

import Image from "next/image";
import { useState } from "react";
import { homeCopy } from "@/lib/home-copy";

const workAreas = [
  {
    title: "Strategische Neuausrichtung",
    description:
      "Wir unterstützen Unternehmen dabei, Strategien und Organisation regelmäßig zu überprüfen, weiterzuentwickeln und Veränderungen operativ umzusetzen.",
    image: "/img/Creative Collaboration at the Idea Board.png",
    imageAlt: "Berater und Führungskräfte entwickeln eine Unternehmensstrategie",
    href: "/unternehmensberatung/strategieberatung-operative-umsetzung",
  },
  {
    title: "Restrukturierung",
    description:
      "Wir begleiten Unternehmen bei der Analyse und Umsetzung von Restrukturierungsmaßnahmen – von Organisation und Prozessen bis zu Kosten und Veränderung.",
    image: "/img/Collaborative Office Document Review.png",
    imageAlt: "Team bespricht Maßnahmen für die Restrukturierung",
    href: "/unternehmensberatung/restrukturierungsberatung/",
  },
  {
    title: "Post Merger Integration",
    description:
      "Wir unterstützen Unternehmen bei Unternehmenskauf und -verkauf sowie bei der anschließenden Integration und Umsetzung.",
    image: "/img/Executive Boardroom Discussion.png",
    imageAlt: "Führungskräfte besprechen eine Unternehmensentscheidung",
    href: "/unternehmensberatung/post-merger-integration",
  },
  {
    title: "Executive Search und Headhunting",
    description:
      "Wir unterstützen Unternehmen mit maßgeschneiderten Suchverfahren bei der Besetzung von Fach- und Führungspositionen.",
    image: "/img/Modern Office Presentation Around the Table (1).png",
    imageAlt: "Führungskräfte besprechen eine Personalentscheidung",
    href: "/personalberatung/executive-search",
  },
];

export default function SharpestWorkSection({
  content,
}: {
  content: Record<string, string>;
}) {
  const text = (key: string, fallback: string) => homeCopy(content, `home.disciplines.${key}`, fallback);
  const imageText = (key: string, fallback: string) =>
    homeCopy(content, `home.sharpest.${key}`, fallback);
  const cards = workAreas.map((workArea, index) => {
    const prefix = `area.${index}`;
    return {
      ...workArea,
      title: text(`${prefix}.title`, workArea.title),
      description: text(`${prefix}.description`, workArea.description),
      image: imageText(`${prefix}.image`, workArea.image),
      imageAlt: imageText(`${prefix}.image_alt`, workArea.imageAlt),
    };
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const activeWork = cards[activeIndex];
  const nextWork = cards[(activeIndex + 1) % cards.length];

  function showPreviousWork() {
    setActiveIndex((index) => (index - 1 + cards.length) % cards.length);
  }

  function showNextWork() {
    setActiveIndex((index) => (index + 1) % cards.length);
  }

  return (
    <section className="bg-[#faf9f7] px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-28 lg:px-[2.1vw] lg:pb-24 lg:pt-32">
      <div className="mx-auto max-w-[1600px]">
        <header className="mx-auto mb-12 max-w-[760px] text-center sm:mb-16">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9a7434] sm:text-xs">
            {text("eyebrow", "Ganzheitliche Begleitung")}
          </p>
          <h2 className="font-serif text-3xl font-normal leading-tight tracking-[-0.035em] text-[#0b1b2b] sm:text-5xl lg:text-[56px]">
            {text("title", "Ganzheitliche")} <em className="font-normal">{text("title_highlight", "Betreuung")}</em>
          </h2>
          <span
            aria-hidden="true"
            className="mx-auto mt-4 block h-px w-12 bg-[#c6a253]"
          />
          <p className="mx-auto mt-5 max-w-[680px] text-sm leading-6 text-[#5b6671] sm:text-base sm:leading-7">
            {text("description", "Schultz & Partner verbindet Unternehmensberatung und Personalberatung. Wir begleiten strategische Neuausrichtung, Restrukturierung und Post Merger Integration ebenso wie die Suche und Auswahl von Fach- und Führungskräften. Unsere Beratung richtet sich nach Ihrer konkreten Aufgabenstellung und umfasst bei Bedarf auch die operative Umsetzung.")}
          </p>
        </header>

        <div className="border border-[#e4e1d8] bg-[#071321] p-6 text-white shadow-[0_18px_40px_rgba(7,19,33,0.12)] sm:p-8 lg:p-12">
          <div className="grid gap-9 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="flex min-h-[250px] flex-col justify-between gap-8 lg:col-span-5 lg:min-h-[240px]">
              <div aria-live="polite">
                <span className="mb-5 inline-block bg-white/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#d3ae61]">
                  {text("focus_label", "Unsere Leistungen")}
                </span>
                <h3 className="max-w-[440px] break-words font-serif text-[28px] font-normal leading-[1.14] tracking-[-0.02em] sm:text-[32px]">
                  {activeWork.title}
                </h3>
                <p className="mt-4 max-w-[460px] text-sm leading-[1.65] text-[#e2e7ec] sm:text-[15px]">
                  {activeWork.description}
                </p>
                <a
                  className="mt-5 inline-flex min-h-11 items-center justify-center bg-[#c6a253] px-6 text-[10px] font-semibold uppercase tracking-[0.11em] text-[#081321] transition-colors hover:bg-[#d7b86f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d7b86f]"
                  href={activeWork.href}
                >
                  {text("cta_label", "Mehr zum Leistungsbereich")}
                </a>
              </div>

              <div
                aria-label="Leistungsbereiche durchblättern"
                className="flex items-center gap-3"
              >
                <button
                  aria-label="Vorherigen Leistungsbereich anzeigen"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-[#c6a253] hover:text-[#c6a253] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6a253]"
                  onClick={showPreviousWork}
                  type="button"
                >
                  <svg
                    aria-hidden="true"
                    fill="none"
                    height="14"
                    viewBox="0 0 24 24"
                    width="14"
                  >
                    <path
                      d="M19 12H5m0 0 6 6m-6-6 6-6"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                    />
                  </svg>
                </button>
                <div className="flex items-center gap-1.5">
                  {cards.map((workArea, index) => (
                    <button
                      aria-label={`${workArea.title} anzeigen`}
                      aria-pressed={index === activeIndex}
                      className={`h-[3px] transition-all ${
                        index === activeIndex
                          ? "w-7 bg-[#c6a253]"
                          : "w-4 bg-white/25 hover:bg-white/60"
                      }`}
                      key={workArea.title}
                      onClick={() => setActiveIndex(index)}
                      type="button"
                    />
                  ))}
                </div>
                <button
                  aria-label="Nächsten Leistungsbereich anzeigen"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-[#c6a253] hover:text-[#c6a253] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6a253]"
                  onClick={showNextWork}
                  type="button"
                >
                  <svg
                    aria-hidden="true"
                    fill="none"
                    height="14"
                    viewBox="0 0 24 24"
                    width="14"
                  >
                    <path
                      d="M5 12h14m0 0-6-6m6 6-6 6"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div
              aria-label="Bilder zu unseren Leistungsbereichen"
              className="grid min-w-0 grid-cols-1 items-center gap-4 sm:grid-cols-2 lg:col-span-7"
              id="work-area-images"
            >
              {[activeWork, nextWork].map((workArea, index) => (
                <div
                  className={`group relative aspect-[1.35] overflow-hidden border border-white/10 ${
                    index === 1 ? "mt-3 sm:mt-5" : ""
                  }`}
                  key={workArea.title}
                >
                  <Image
                    alt={workArea.imageAlt}
                    className="object-cover grayscale contrast-125 brightness-90 transition-transform duration-500 group-hover:scale-105"
                    fill
                    sizes="(max-width: 1023px) 45vw, 28vw"
                    src={workArea.image}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
