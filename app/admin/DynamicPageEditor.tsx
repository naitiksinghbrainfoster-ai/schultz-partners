"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import DynamicPageRenderer from "@/components/DynamicPageRenderer";
import type {
  DynamicPageCard,
  DynamicPageSections,
  RichTextNode,
} from "@/lib/dynamic-pages";
import {
  publishDynamicPage,
  saveDynamicPageNavigation,
  saveDynamicPageDraft,
  updateDynamicPageDetails,
  unpublishDynamicPage,
} from "./dynamic-page-actions";
import {
  footerMenuItems,
  getDefaultHeaderMenuParent,
  headerMenuGroups,
} from "@/lib/site-navigation";
import MediaPicker from "./MediaPicker";

function TextField({
  label,
  value,
  onChange,
  multiline = false,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  placeholder?: string;
}) {
  const className =
    "w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20";
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-brand-slate">{label}</span>
      {multiline ? (
        <textarea
          className={`${className} min-h-24`}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          value={value}
        />
      ) : (
        <input
          className={className}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          value={value}
        />
      )}
    </label>
  );
}

function SectionToggle({
  enabled,
  onChange,
}: {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-brand-slate">
      <input
        checked={enabled}
        className="rounded border-brand-border text-brand-navy focus:ring-brand-gold"
        onChange={(event) => onChange(event.target.checked)}
        type="checkbox"
      />
      Show section
    </label>
  );
}

function RichTextEditor({
  value,
  onChange,
}: {
  value: RichTextNode;
  onChange: (value: RichTextNode) => void;
}) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: value,
    immediatelyRender: false,
    onUpdate: ({ editor: currentEditor }) => {
      onChange(currentEditor.getJSON() as RichTextNode);
    },
  });

  return (
    <div className="overflow-hidden rounded-sm border border-brand-border bg-white">
      <div aria-label="Text formatting" className="flex flex-wrap gap-1 border-b border-brand-border bg-[#fbfbfa] p-2">
        {[
          { label: "Bold", run: () => editor?.chain().focus().toggleBold().run(), active: editor?.isActive("bold") },
          { label: "Italic", run: () => editor?.chain().focus().toggleItalic().run(), active: editor?.isActive("italic") },
          { label: "H2", run: () => editor?.chain().focus().toggleHeading({ level: 2 }).run(), active: editor?.isActive("heading", { level: 2 }) },
          { label: "List", run: () => editor?.chain().focus().toggleBulletList().run(), active: editor?.isActive("bulletList") },
          { label: "Quote", run: () => editor?.chain().focus().toggleBlockquote().run(), active: editor?.isActive("blockquote") },
        ].map((button) => (
          <button
            aria-pressed={Boolean(button.active)}
            className={`rounded-sm border px-2.5 py-1.5 text-xs font-semibold ${button.active ? "border-brand-navy bg-brand-navy text-white" : "border-brand-border bg-white text-brand-slate hover:border-brand-gold"}`}
            key={button.label}
            onClick={button.run}
            type="button"
          >
            {button.label}
          </button>
        ))}
      </div>
      <EditorContent
        className="prose prose-sm max-w-none min-h-40 px-4 py-3 text-brand-slate focus:outline-none"
        editor={editor}
      />
    </div>
  );
}

function PreviewFrame({
  sections,
  title,
}: {
  sections: DynamicPageSections;
  title: string;
}) {
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const width = viewport === "desktop" ? "100%" : viewport === "tablet" ? "768px" : "390px";

  return (
    <section className="overflow-hidden rounded-sm border border-brand-border bg-white shadow-sm">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-border px-4 py-3">
        <h2 className="font-serif text-lg font-semibold text-brand-navy">Live preview</h2>
        <div className="flex gap-1">
          {(["desktop", "tablet", "mobile"] as const).map((size) => (
            <button
              aria-pressed={viewport === size}
              className={`rounded-sm px-2.5 py-1.5 text-[10px] font-semibold capitalize ${viewport === size ? "bg-brand-navy text-white" : "border border-brand-border text-brand-muted"}`}
              key={size}
              onClick={() => setViewport(size)}
              type="button"
            >
              {size}
            </button>
          ))}
        </div>
      </header>
      <div className="max-h-[75vh] overflow-auto bg-[#e7e9ed] p-2 sm:p-4">
        <div
          className="mx-auto min-h-64 overflow-hidden bg-white shadow-sm"
          style={{ maxWidth: "100%", width }}
        >
          <DynamicPageRenderer sections={sections} title={title} />
        </div>
      </div>
    </section>
  );
}

export default function DynamicPageEditor({
  pageId,
  pagePath,
  initialParentPath,
  parentOptions,
  title,
  initialSections,
  isPublished,
  initialPlacement,
  initialNavigationParent,
}: {
  pageId: string;
  pagePath: string;
  initialParentPath: string;
  parentOptions: { path: string; title: string }[];
  title: string;
  initialSections: DynamicPageSections;
  isPublished: boolean;
  initialPlacement: "header" | "footer" | "none";
  initialNavigationParent: string | null;
}) {
  const router = useRouter();
  const [sections, setSections] = useState(initialSections);
  const [pageTitle, setPageTitle] = useState(title);
  const [savedTitle, setSavedTitle] = useState(title);
  const [parentPath, setParentPath] = useState(initialParentPath);
  const [slug, setSlug] = useState(pagePath.slice(pagePath.lastIndexOf("/") + 1));
  const [savedPagePath, setSavedPagePath] = useState(pagePath);
  const [published, setPublished] = useState(isPublished);
  const [navigationPlacement, setNavigationPlacement] = useState(initialPlacement);
  const [navigationParent, setNavigationParent] = useState(
    initialNavigationParent ?? getDefaultHeaderMenuParent(pagePath),
  );
  const [isPending, startTransition] = useTransition();
  const [notice, setNotice] = useState("");
  const [error, setError] = useState(false);
  const pagePathPreview = `${parentPath.replace(/\/+$/, "")}/${slug}`;

  const updateSection = <K extends keyof DynamicPageSections>(
    key: K,
    update: Partial<DynamicPageSections[K]>,
  ) => {
    setSections((current) => ({
      ...current,
      [key]: { ...current[key], ...update },
    }));
  };
  const runAction = (
    action: () => Promise<{ success: boolean; message: string }>,
  ) => {
    setNotice("");
    startTransition(async () => {
      try {
        const result = await action();
        setNotice(result.message);
        setError(!result.success);
        if (result.success && result.message === "Page published.") {
          setPublished(true);
        } else if (result.success && result.message === "Page unpublished.") {
          setPublished(false);
        }
      } catch (caught) {
        setNotice(caught instanceof Error ? caught.message : "Could not save page.");
        setError(true);
      }
    });
  };

  const addCard = () => {
    const card: DynamicPageCard = {
      id: crypto.randomUUID(),
      title: "",
      description: "",
      mediaType: "icon",
      image: "",
      icon: "check_circle",
    };
    updateSection("services", { cards: [...sections.services.cards, card] });
  };
  const updateCard = (id: string, update: Partial<DynamicPageCard>) => {
    updateSection("services", {
      cards: sections.services.cards.map((card) =>
        card.id === id ? { ...card, ...update } : card,
      ),
    });
  };
  const moveCard = (index: number, offset: number) => {
    const next = [...sections.services.cards];
    const target = index + offset;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    updateSection("services", { cards: next });
  };
  const changeNavigationPlacement = (placement: "header" | "footer" | "none") => {
    setNavigationPlacement(placement);
    if (placement === "header" && !headerMenuGroups.some((menu) => menu.id === navigationParent)) {
      setNavigationParent(getDefaultHeaderMenuParent(pagePath));
    } else if (placement === "footer" && !footerMenuItems.some((menu) => menu.id === navigationParent)) {
      setNavigationParent(footerMenuItems[0].id);
    } else if (placement === "none") {
      setNavigationParent("");
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">Dynamic page editor</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">{savedTitle}</h1>
          <p className="mt-2 font-mono text-xs text-brand-muted">{savedPagePath}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${published ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>
            {published ? "Published" : "Draft"}
          </span>
          <a
            className="rounded-sm border border-brand-border bg-white px-3 py-2 text-xs font-semibold text-brand-navy hover:border-brand-gold"
            href={`/admin/preview/${pageId}`}
            rel="noreferrer"
            target="_blank"
          >
            Preview page
          </a>
        </div>
      </header>

      <section className="rounded-sm border border-brand-border bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4">
          <h2 className="font-serif text-xl font-semibold text-brand-navy">Page title and URL</h2>
          <p className="mt-1 text-xs leading-5 text-brand-muted">
            The parent page and slug determine the URL. Navigation placement is managed separately below.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Page title" onChange={setPageTitle} value={pageTitle} />
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-brand-slate">Parent page</span>
            <select
              className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm"
              onChange={(event) => setParentPath(event.target.value)}
              value={parentPath}
            >
              {parentOptions.map((parent) => (
                <option key={parent.path} value={parent.path}>
                  {parent.title} — {parent.path}
                </option>
              ))}
            </select>
          </label>
          <TextField label="URL slug" onChange={setSlug} value={slug} />
        </div>
        <p className="mt-3 break-all text-xs text-brand-muted">
          URL preview: <span className="font-mono text-brand-navy">{pagePathPreview}</span>
        </p>
        <button
          className="mt-4 rounded-sm border border-brand-navy px-4 py-2 text-xs font-semibold text-brand-navy hover:bg-brand-offwhite disabled:opacity-60"
          disabled={isPending}
          onClick={() =>
            runAction(async () => {
              const result = await updateDynamicPageDetails(
                pageId,
                pageTitle,
                parentPath,
                slug,
              );
              if (result.success) {
                setSavedTitle(pageTitle.trim());
                setSavedPagePath(pagePathPreview);
                router.refresh();
              }
              return result;
            })
          }
          type="button"
        >
          Save page details
        </button>
      </section>

      <section className="rounded-sm border border-brand-border bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4">
          <h2 className="font-serif text-xl font-semibold text-brand-navy">Page Placement</h2>
          <p className="mt-1 text-xs leading-5 text-brand-muted">
            Navigation placement is separate from the page URL hierarchy.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-brand-slate">Navigation location</span>
            <select
              className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm"
              onChange={(event) => changeNavigationPlacement(event.target.value as "header" | "footer" | "none")}
              value={navigationPlacement}
            >
              <option value="header">Header Menu</option>
              <option value="footer">Footer Menu</option>
              <option value="none">None (Don&apos;t show in navigation)</option>
            </select>
          </label>
          {navigationPlacement === "header" ? (
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-brand-slate">Header parent menu item</span>
              <select
                className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm"
                onChange={(event) => setNavigationParent(event.target.value)}
                value={navigationParent}
              >
                {headerMenuGroups.map((menu) => <option key={menu.id} value={menu.id}>{menu.label}</option>)}
              </select>
            </label>
          ) : navigationPlacement === "footer" ? (
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-brand-slate">Footer parent menu item</span>
              <select
                className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm"
                onChange={(event) => setNavigationParent(event.target.value)}
                value={navigationParent}
              >
                {footerMenuItems.map((menu) => <option key={menu.id} value={menu.id}>{menu.label}</option>)}
              </select>
            </label>
          ) : (
            <p className="self-end text-xs text-brand-muted">
              The page remains available at its URL and in Admin → Pages.
            </p>
          )}
        </div>
        <button
          className="mt-4 rounded-sm border border-brand-navy px-4 py-2 text-xs font-semibold text-brand-navy hover:bg-brand-offwhite disabled:opacity-60"
          disabled={isPending}
          onClick={() =>
            runAction(() =>
              saveDynamicPageNavigation(
                pageId,
                navigationPlacement,
                navigationPlacement === "none" ? "" : navigationParent,
              ),
            )
          }
          type="button"
        >
          Save page placement
        </button>
      </section>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(390px,0.9fr)]">
        <div className="space-y-4">
          <section className="rounded-sm border border-brand-border bg-white p-4 sm:p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl font-semibold text-brand-navy">1. Hero section</h2>
                <p className="mt-1 text-xs text-brand-muted">The first section visitors see.</p>
              </div>
              <SectionToggle enabled={sections.hero.enabled} onChange={(enabled) => updateSection("hero", { enabled })} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Main heading" onChange={(title) => updateSection("hero", { title })} value={sections.hero.title} />
              <TextField label="Subtitle / description" onChange={(subtitle) => updateSection("hero", { subtitle })} value={sections.hero.subtitle} multiline />
              <MediaPicker
                label="Background / featured image"
                mediaId={sections.hero.imageMediaId}
                onChange={({ url: image, mediaId: imageMediaId }) =>
                  updateSection("hero", { image, imageMediaId })
                }
                value={sections.hero.image}
              />
              <div className="space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-brand-slate">Image positioning</span>
                  <select
                    className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm"
                    onChange={(event) => updateSection("hero", { imagePosition: event.target.value })}
                    value={sections.hero.imagePosition}
                  >
                    {["center", "left", "right", "top", "bottom"].map((position) => <option key={position} value={position}>{position}</option>)}
                  </select>
                </label>
                <TextField label="CTA button text" onChange={(ctaText) => updateSection("hero", { ctaText })} value={sections.hero.ctaText} />
                <TextField label="CTA button URL" onChange={(ctaUrl) => updateSection("hero", { ctaUrl })} value={sections.hero.ctaUrl} placeholder="/kontakt" />
              </div>
            </div>
          </section>

          <section className="rounded-sm border border-brand-border bg-white p-4 sm:p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl font-semibold text-brand-navy">2. Introduction section</h2>
                <p className="mt-1 text-xs text-brand-muted">Add formatted text and an optional image.</p>
              </div>
              <SectionToggle enabled={sections.introduction.enabled} onChange={(enabled) => updateSection("introduction", { enabled })} />
            </div>
            <div className="space-y-4">
              <TextField label="Section heading" onChange={(title) => updateSection("introduction", { title })} value={sections.introduction.title} />
              <div>
                <span className="mb-1.5 block text-xs font-semibold text-brand-slate">Rich text</span>
                <RichTextEditor onChange={(body) => updateSection("introduction", { body })} value={sections.introduction.body} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <MediaPicker
                  label="Introduction image"
                  mediaId={sections.introduction.imageMediaId}
                  onChange={({ url: image, mediaId: imageMediaId }) =>
                    updateSection("introduction", { image, imageMediaId })
                  }
                  value={sections.introduction.image}
                />
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-brand-slate">Image position</span>
                  <select
                    className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm"
                    onChange={(event) => updateSection("introduction", { imagePosition: event.target.value as "left" | "right" })}
                    value={sections.introduction.imagePosition}
                  >
                    <option value="left">Left</option>
                    <option value="right">Right</option>
                  </select>
                </label>
              </div>
            </div>
          </section>

          <section className="rounded-sm border border-brand-border bg-white p-4 sm:p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl font-semibold text-brand-navy">3. Services / features section</h2>
                <p className="mt-1 text-xs text-brand-muted">Add cards and use the arrows to change their order.</p>
              </div>
              <SectionToggle enabled={sections.services.enabled} onChange={(enabled) => updateSection("services", { enabled })} />
            </div>
            <div className="space-y-4">
              <TextField label="Section heading" onChange={(title) => updateSection("services", { title })} value={sections.services.title} />
              <TextField label="Section description" onChange={(description) => updateSection("services", { description })} value={sections.services.description} multiline />
              {sections.services.cards.map((card, index) => (
                <article className="space-y-4 rounded-sm border border-brand-border bg-[#fbfbfa] p-4" key={card.id}>
                  <header className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-semibold text-brand-navy">Feature {index + 1}</h3>
                    <div className="flex gap-1">
                      <button aria-label={`Move feature ${index + 1} up`} className="rounded border border-brand-border bg-white px-2 py-1 text-xs" onClick={() => moveCard(index, -1)} type="button">↑</button>
                      <button aria-label={`Move feature ${index + 1} down`} className="rounded border border-brand-border bg-white px-2 py-1 text-xs" onClick={() => moveCard(index, 1)} type="button">↓</button>
                      <button className="rounded border border-red-200 bg-white px-2 py-1 text-xs text-red-700" onClick={() => updateSection("services", { cards: sections.services.cards.filter((entry) => entry.id !== card.id) })} type="button">Delete</button>
                    </div>
                  </header>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextField label="Card title" onChange={(title) => updateCard(card.id, { title })} value={card.title} />
                    <TextField label="Card description" onChange={(description) => updateCard(card.id, { description })} value={card.description} multiline />
                  </div>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-brand-slate">Card media</span>
                    <select
                      className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm sm:w-56"
                      onChange={(event) => updateCard(card.id, { mediaType: event.target.value as "image" | "icon" })}
                      value={card.mediaType}
                    >
                      <option value="icon">Icon</option>
                      <option value="image">Image</option>
                    </select>
                  </label>
                  {card.mediaType === "image" ? (
                    <MediaPicker
                      label="Card image"
                      mediaId={card.imageMediaId}
                      onChange={({ url: image, mediaId: imageMediaId }) =>
                        updateCard(card.id, { image, imageMediaId })
                      }
                      value={card.image}
                    />
                  ) : (
                    <TextField label="Material icon name" onChange={(icon) => updateCard(card.id, { icon })} value={card.icon} placeholder="check_circle" />
                  )}
                </article>
              ))}
              <button
                className="rounded-sm border border-brand-navy px-4 py-2 text-xs font-semibold text-brand-navy hover:bg-brand-offwhite disabled:opacity-50"
                disabled={sections.services.cards.length >= 30}
                onClick={addCard}
                type="button"
              >
                Add feature card
              </button>
            </div>
          </section>

          <section className="rounded-sm border border-brand-border bg-white p-4 sm:p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl font-semibold text-brand-navy">4. Call to action section</h2>
                <p className="mt-1 text-xs text-brand-muted">Finish with a clear next step.</p>
              </div>
              <SectionToggle enabled={sections.cta.enabled} onChange={(enabled) => updateSection("cta", { enabled })} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Heading" onChange={(title) => updateSection("cta", { title })} value={sections.cta.title} />
              <TextField label="Description" onChange={(description) => updateSection("cta", { description })} value={sections.cta.description} multiline />
              <TextField label="Button text" onChange={(buttonText) => updateSection("cta", { buttonText })} value={sections.cta.buttonText} />
              <TextField label="Button URL" onChange={(buttonUrl) => updateSection("cta", { buttonUrl })} value={sections.cta.buttonUrl} placeholder="/kontakt" />
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-brand-slate">Background color</span>
                <input className="h-11 w-full rounded-sm border border-brand-border bg-white p-1" onChange={(event) => updateSection("cta", { backgroundColor: event.target.value })} type="color" value={sections.cta.backgroundColor} />
              </label>
              <MediaPicker
                label="Background image (optional)"
                mediaId={sections.cta.backgroundImageMediaId}
                onChange={({ url: backgroundImage, mediaId: backgroundImageMediaId }) =>
                  updateSection("cta", { backgroundImage, backgroundImageMediaId })
                }
                value={sections.cta.backgroundImage}
              />
            </div>
          </section>

          <div className="sticky bottom-2 z-10 rounded-sm border border-brand-border bg-white/95 p-3 shadow-lg backdrop-blur">
            {notice && (
              <p aria-live="polite" className={`mb-3 rounded-sm px-3 py-2 text-sm ${error ? "bg-red-50 text-red-800" : "bg-green-50 text-green-800"}`} role={error ? "alert" : "status"}>
                {notice}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <button
                className="rounded-sm bg-brand-navy px-4 py-2.5 text-xs font-semibold text-white hover:bg-brand-slate disabled:opacity-60"
                disabled={isPending}
                onClick={() => runAction(() => saveDynamicPageDraft(pageId, sections))}
                type="button"
              >
                {isPending ? "Saving..." : "Save draft"}
              </button>
              <button
                className="rounded-sm bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
                disabled={isPending}
                onClick={() => runAction(() => publishDynamicPage(pageId, sections))}
                type="button"
              >
                Publish changes
              </button>
              {published && (
                <button
                  className="rounded-sm border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 disabled:opacity-60"
                  disabled={isPending}
                  onClick={() => runAction(() => unpublishDynamicPage(pageId))}
                  type="button"
                >
                  Unpublish
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="xl:sticky xl:top-24">
          <PreviewFrame sections={sections} title={pageTitle} />
        </div>
      </div>
    </div>
  );
}
