import type { CSSProperties, ReactNode } from "react";
import {
  isSafeDynamicPageUrl,
  type DynamicPageSections,
  type RichTextNode,
} from "@/lib/dynamic-pages";

function renderRichText(node: RichTextNode, key: string): ReactNode {
  if (node.type === "text") {
    let text: ReactNode = node.text ?? "";
    for (const mark of node.marks ?? []) {
      if (mark.type === "bold") text = <strong key={`${key}-bold`}>{text}</strong>;
      if (mark.type === "italic") text = <em key={`${key}-italic`}>{text}</em>;
      if (mark.type === "strike") text = <s key={`${key}-strike`}>{text}</s>;
      if (mark.type === "code") text = <code key={`${key}-code`}>{text}</code>;
      if (mark.type === "link") {
        const href = mark.attrs?.href;
        if (isSafeDynamicPageUrl(href)) {
          text = (
            <a
              className="underline underline-offset-2"
              href={href}
              key={`${key}-link`}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
            >
              {text}
            </a>
          );
        }
      }
    }
    return <span key={key}>{text}</span>;
  }

  const children = (node.content ?? []).map((child, index) =>
    renderRichText(child, `${key}-${index}`),
  );
  switch (node.type) {
    case "doc":
      return <div key={key}>{children}</div>;
    case "paragraph":
      return <p className="mb-4 last:mb-0" key={key}>{children}</p>;
    case "heading": {
      const level =
        typeof node.attrs?.level === "number" &&
        node.attrs.level >= 2 &&
        node.attrs.level <= 4
          ? node.attrs.level
          : 3;
      const Tag = `h${level}` as "h2" | "h3" | "h4";
      return (
        <Tag className="mb-3 font-serif text-2xl font-semibold text-brand-navy" key={key}>
          {children}
        </Tag>
      );
    }
    case "bulletList":
      return <ul className="mb-4 list-disc space-y-2 pl-6 last:mb-0" key={key}>{children}</ul>;
    case "orderedList":
      return <ol className="mb-4 list-decimal space-y-2 pl-6 last:mb-0" key={key}>{children}</ol>;
    case "listItem":
      return <li key={key}>{children}</li>;
    case "blockquote":
      return <blockquote className="my-4 border-l-2 border-brand-gold pl-4 italic" key={key}>{children}</blockquote>;
    case "horizontalRule":
      return <hr className="my-5 border-brand-border" key={key} />;
    case "hardBreak":
      return <br key={key} />;
    default:
      return null;
  }
}

function ImageBlock({
  src,
  alt,
  className,
  style,
}: {
  src: string;
  alt: string;
  className: string;
  style?: CSSProperties;
}) {
  return <img alt={alt} className={className} loading="lazy" src={src} style={style} />;
}

export default function DynamicPageRenderer({
  title,
  sections,
}: {
  title: string;
  sections: DynamicPageSections;
}) {
  const { hero, introduction, services, cta } = sections;

  return (
    <main className="w-full bg-[#f7f9fb] text-brand-slate">
      {hero.enabled && (
        <section className="bg-[#f2f4f6] px-4 pb-16 pt-36 sm:px-6 sm:pb-20 sm:pt-40 lg:px-8 lg:pb-24 lg:pt-44">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className={hero.image ? "lg:col-span-7" : "lg:col-span-12"}>
              <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
                {hero.title || title}
              </h1>
              {hero.subtitle && (
                <p className="mt-5 max-w-3xl font-serif text-xl leading-relaxed text-[#775a19] sm:text-2xl">
                  {hero.subtitle}
                </p>
              )}
              {hero.ctaText && hero.ctaUrl && (
                <a
                  className="mt-8 inline-flex min-h-12 items-center justify-center rounded bg-brand-navy px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate"
                  href={hero.ctaUrl}
                >
                  {hero.ctaText}
                </a>
              )}
            </div>
            {hero.image && (
              <div className="relative min-h-64 overflow-hidden rounded shadow-xl lg:col-span-5 lg:min-h-[400px]">
                <ImageBlock
                  alt={hero.title || title}
                  className="absolute inset-0 h-full w-full object-cover"
                  src={hero.image}
                  style={{ objectPosition: hero.imagePosition }}
                />
              </div>
            )}
          </div>
        </section>
      )}

      {introduction.enabled && (
        <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-16">
            {introduction.image && (
              <div
                className={`relative min-h-64 overflow-hidden rounded bg-[#f2f4f6] lg:col-span-5 ${
                  introduction.imagePosition === "right" ? "lg:order-2" : ""
                }`}
              >
                <ImageBlock
                  alt={introduction.title || title}
                  className="absolute inset-0 h-full w-full object-cover"
                  src={introduction.image}
                />
              </div>
            )}
            <div className={`text-sm leading-relaxed text-brand-muted sm:text-base ${introduction.image ? "lg:col-span-7" : "lg:col-span-12"}`}>
              {introduction.title && (
                <h2 className="mb-5 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  {introduction.title}
                </h2>
              )}
              {renderRichText(introduction.body, "intro")}
            </div>
          </div>
        </section>
      )}

      {services.enabled && (
        <section className="bg-[#f2f4f6] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              {services.title && (
                <h2 className="font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  {services.title}
                </h2>
              )}
              {services.description && (
                <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                  {services.description}
                </p>
              )}
            </div>
            {services.cards.length > 0 && (
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {services.cards.map((card) => (
                  <article className="overflow-hidden rounded-sm bg-white p-6 shadow-sm" key={card.id}>
                    {card.mediaType === "image" && card.image ? (
                      <div className="relative mb-5 aspect-[16/10] overflow-hidden bg-[#f2f4f6]">
                        <ImageBlock
                          alt={card.title}
                          className="absolute inset-0 h-full w-full object-cover"
                          src={card.image}
                        />
                      </div>
                    ) : card.icon ? (
                      <span aria-hidden="true" className="material-symbols-outlined text-3xl text-[#775a19]">
                        {card.icon}
                      </span>
                    ) : null}
                    <h3 className="mt-3 font-serif text-xl font-semibold text-brand-navy">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                      {card.description}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {cta.enabled && (
        <section
          className="relative isolate overflow-hidden px-4 py-14 text-white sm:px-6 lg:px-8"
          style={{
            backgroundColor: cta.backgroundColor,
            ...(cta.backgroundImage
              ? { backgroundImage: `linear-gradient(#142238b3,#142238b3), url("${cta.backgroundImage}")` }
              : {}),
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              {cta.title && (
                <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
                  {cta.title}
                </h2>
              )}
              {cta.description && (
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-200">
                  {cta.description}
                </p>
              )}
            </div>
            {cta.buttonText && cta.buttonUrl && (
              <a
                className="inline-flex min-h-12 shrink-0 items-center justify-center rounded bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-brand-navy transition-colors hover:bg-[#ffdea5]"
                href={cta.buttonUrl}
              >
                {cta.buttonText}
              </a>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
