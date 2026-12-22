"use client";

import { useState } from "react";
import Heading from "@tiptap/extension-heading";
import Link from "@tiptap/extension-link";
import Paragraph from "@tiptap/extension-paragraph";
import TextAlign from "@tiptap/extension-text-align";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableHeader } from "@tiptap/extension-table-header";
import { TableCell } from "@tiptap/extension-table-cell";
import {
  useEditor,
  useEditorState,
  EditorContent,
  type Editor,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  isSafeBlogLink,
  type BlogDocument,
} from "@/lib/blog-content";
import {
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

function safeSpacing(value: string) {
  const spacing = value.trim();
  return /^-?\d+(?:\.\d+)?(?:px|pt|em|rem|%)$/i.test(spacing) ||
    /^\d+(?:\.\d+)?$/.test(spacing) ||
    spacing === "normal"
    ? spacing
    : null;
}

function spacingAttributes() {
  return {
    marginTop: {
      default: null,
      parseHTML: (element: HTMLElement) =>
        safeSpacing(
          element.style.marginTop ||
            element.style.getPropertyValue("mso-para-margin-before"),
        ),
      renderHTML: (attributes: Record<string, unknown>) => {
        const value = attributes.marginTop;
        return typeof value === "string" ? { style: `margin-top: ${value}` } : {};
      },
    },
    marginBottom: {
      default: null,
      parseHTML: (element: HTMLElement) =>
        safeSpacing(
          element.style.marginBottom ||
            element.style.getPropertyValue("mso-para-margin-after"),
        ),
      renderHTML: (attributes: Record<string, unknown>) => {
        const value = attributes.marginBottom;
        return typeof value === "string"
          ? { style: `margin-bottom: ${value}` }
          : {};
      },
    },
    lineHeight: {
      default: null,
      parseHTML: (element: HTMLElement) =>
        safeSpacing(
          element.style.lineHeight ||
            element.style.getPropertyValue("mso-line-height-alt"),
        ),
      renderHTML: (attributes: Record<string, unknown>) => {
        const value = attributes.lineHeight;
        return typeof value === "string" ? { style: `line-height: ${value}` } : {};
      },
    },
  };
}

const editorExtensions = [
  StarterKit.configure({
    heading: false,
    link: false,
    paragraph: false,
  }),
  Paragraph.extend({
    addAttributes() {
      return { ...this.parent?.(), ...spacingAttributes() };
    },
  }),
  Heading.extend({
    addAttributes() {
      return { ...this.parent?.(), ...spacingAttributes() };
    },
  }),
  Link.configure({
    openOnClick: false,
    isAllowedUri: (href) => isSafeBlogLink(href),
  }),
  TextAlign.configure({ types: ["heading", "paragraph"] }),
  Table.configure({ resizable: false }),
  TableRow,
  TableHeader,
  TableCell,
];

function copyWordStyles(source: HTMLElement, target: HTMLElement) {
  const alignment = source.style.textAlign.toLowerCase();
  if (["left", "center", "right", "justify"].includes(alignment)) {
    target.style.textAlign = alignment;
  }

  const margins: Array<[string, string, string]> = [
    ["margin-top", "margin-top", "mso-para-margin-before"],
    ["margin-bottom", "margin-bottom", "mso-para-margin-after"],
    ["line-height", "line-height", "mso-line-height-alt"],
  ];

  margins.forEach(([property, cssName, wordName]) => {
    const value =
      source.style.getPropertyValue(property) ||
      source.style.getPropertyValue(wordName);
    const safeValue = safeSpacing(value);
    if (safeValue) {
      target.style.setProperty(cssName, safeValue);
    }
  });
}

function wordHeadingLevel(paragraph: HTMLParagraphElement) {
  const source = `${paragraph.className} ${paragraph.getAttribute("style") ?? ""}`;
  if (/mso-title|msoheading1|heading\s*1/i.test(source)) return 1;
  if (/msoheading2|heading\s*2/i.test(source)) return 2;
  if (/msoheading3|heading\s*3/i.test(source)) return 3;
  return null;
}

function wordListInfo(paragraph: HTMLParagraphElement) {
  const source = `${paragraph.className} ${paragraph.getAttribute("style") ?? ""}`;
  if (!/msolistparagraph|mso-list/i.test(source)) {
    return null;
  }

  const marker = Array.from(paragraph.querySelectorAll("span")).find((span) =>
    /mso-list\s*:\s*ignore/i.test(span.getAttribute("style") ?? ""),
  );
  const markerText = marker?.textContent ?? paragraph.textContent ?? "";
  const number = markerText.match(/^\s*(\d+)[.)]/)?.[1];
  const ordered = Boolean(number) || /^\s*[a-z][.)]/i.test(markerText);

  if (marker) {
    marker.remove();
  } else {
    const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
    const firstText = walker.nextNode();
    if (firstText) {
      firstText.textContent = firstText.textContent?.replace(
        /^\s*(?:\uF0B7|[•·▪◦○●]|\d+[.)]|[a-z][.)]|o)\s*/i,
        "",
      ) ?? "";
    }
  }

  return {
    kind: ordered ? "ol" : "ul",
    start: number ? Number(number) : undefined,
  } as const;
}

function convertWordLists(container: HTMLElement, parsed: Document) {
  let currentList: HTMLOListElement | HTMLUListElement | null = null;

  Array.from(container.children).forEach((child) => {
    if (child.tagName === "P") {
      const paragraph = child as HTMLParagraphElement;
      const info = wordListInfo(paragraph);
      if (!info) {
        currentList = null;
        return;
      }

      if (!currentList || currentList.tagName.toLowerCase() !== info.kind) {
        if (info.kind === "ol") {
          const orderedList = parsed.createElement("ol");
          if (info.start && info.start > 1) {
            orderedList.start = info.start;
          }
          currentList = orderedList;
        } else {
          currentList = parsed.createElement("ul");
        }
        container.insertBefore(currentList, paragraph);
      }

      const listItem = parsed.createElement("li");
      const listParagraph = parsed.createElement("p");
      copyWordStyles(paragraph, listParagraph);
      while (paragraph.firstChild) {
        listParagraph.appendChild(paragraph.firstChild);
      }
      listItem.appendChild(listParagraph);
      currentList.appendChild(listItem);
      paragraph.remove();
      return;
    }

    currentList = null;
    if (child.tagName !== "UL" && child.tagName !== "OL") {
      convertWordLists(child as HTMLElement, parsed);
    }
  });
}

function applyWordStyles(parsed: Document) {
  const classRules = new Map<string, Map<string, string>>();
  const tagRules = new Map<string, Map<string, string>>();
  const declarations = /([^{}]+)\{([^{}]*)\}/g;
  const styles = Array.from(parsed.querySelectorAll("style"))
    .map((style) => style.textContent ?? "")
    .join("\n");
  let rule: RegExpExecArray | null;

  while ((rule = declarations.exec(styles))) {
    const values = new Map<string, string>();
    rule[2].split(";").forEach((declaration) => {
      const separator = declaration.indexOf(":");
      if (separator < 0) return;
      const property = declaration.slice(0, separator).trim().toLowerCase();
      const value = declaration.slice(separator + 1).trim();
      if (value) values.set(property, value);
    });

    rule[1].split(",").forEach((selector) => {
      const className = selector.trim().match(/^(?:[a-z][\w-]*\s*)?\.([\w-]+)$/i)?.[1];
      if (className) {
        const key = className.toLowerCase();
        const existing = classRules.get(key) ?? new Map<string, string>();
        values.forEach((value, property) => existing.set(property, value));
        classRules.set(key, existing);
      }

      const tagName = selector
        .trim()
        .match(/^(p|h[1-6]|li|div|span)$/i)?.[1];
      if (tagName) {
        const key = tagName.toLowerCase();
        const existing = tagRules.get(key) ?? new Map<string, string>();
        values.forEach((value, property) => existing.set(property, value));
        tagRules.set(key, existing);
      }
    });
  }

  const propertyMap: Record<string, string> = {
    "text-align": "text-align",
    "margin-top": "margin-top",
    "mso-para-margin-before": "margin-top",
    "margin-bottom": "margin-bottom",
    "mso-para-margin-after": "margin-bottom",
    "line-height": "line-height",
    "mso-line-height-alt": "line-height",
    "font-weight": "font-weight",
    "mso-bidi-font-weight": "font-weight",
    "font-style": "font-style",
    "mso-bidi-font-style": "font-style",
  };

  parsed.body.querySelectorAll<HTMLElement>("*").forEach((element) => {
    const properties = new Map<string, string>();

    Array.from(tagRules.get(element.tagName.toLowerCase()) ?? []).forEach(
      ([property, value]) => properties.set(property, value),
    );
    Array.from(element.classList).forEach((className) => {
      classRules.get(className.toLowerCase())?.forEach((value, property) => {
        properties.set(property, value);
      });
    });

    properties.forEach((value, property) => {
      const targetProperty = propertyMap[property];
      if (!targetProperty || element.style.getPropertyValue(targetProperty)) {
        return;
      }

      if (targetProperty === "text-align") {
        if (["left", "center", "right", "justify"].includes(value.toLowerCase())) {
          element.style.setProperty(targetProperty, value.toLowerCase());
        }
        return;
      }

      if (targetProperty === "font-weight") {
        if (/^(bold|[6-9]00)$/i.test(value)) {
          element.style.fontWeight = value;
        }
        return;
      }

      if (targetProperty === "font-style") {
        if (/^(italic|oblique)$/i.test(value)) {
          element.style.fontStyle = value;
        }
        return;
      }

      const safeValue = safeSpacing(value);
      if (safeValue) {
        element.style.setProperty(targetProperty, safeValue);
      }
    });
  });
}

function preserveWordInlineFormatting(parsed: Document) {
  Array.from(parsed.body.querySelectorAll<HTMLElement>("span, p"))
    .reverse()
    .forEach((element) => {
      const style = element.style;
      const bold =
        /^(bold|[6-9]00)$/i.test(style.fontWeight) ||
        /^(bold|[6-9]00)$/i.test(
          style.getPropertyValue("mso-bidi-font-weight"),
        );
      const italic =
        style.fontStyle === "italic" ||
        /^(italic|oblique)$/i.test(
          style.getPropertyValue("mso-bidi-font-style"),
        );

      if (!bold && !italic) {
        return;
      }

      const strong = bold ? parsed.createElement("strong") : null;
      const emphasis = italic ? parsed.createElement("em") : null;
      const wrapper = strong ?? emphasis;
      if (!wrapper) return;

      if (strong && emphasis) {
        strong.appendChild(emphasis);
      }

      const contentWrapper = emphasis ?? strong;
      while (element.firstChild) {
        contentWrapper?.appendChild(element.firstChild);
      }

      if (element.tagName === "P") {
        element.appendChild(wrapper);
      } else {
        element.replaceWith(wrapper);
      }
    });
}

function transformWordPaste(html: string) {
  if (!/(?:class\s*=\s*["']?[^>"']*\bmso|mso-list|xmlns:[ow]\s*=|<table\b|<a\b|<button\b|v:(?:shape|rect|roundrect))/i.test(html)) {
    return html;
  }

  const parsed = new DOMParser().parseFromString(html, "text/html");

  const wordLinkAttributes = [
    "href",
    "o:href",
    "hlink",
    "data-href",
    "data-url",
  ];

  const findWordLink = (element: HTMLElement) => {
    for (const attribute of wordLinkAttributes) {
      const value = element.getAttribute(attribute)?.trim();
      if (value) {
        return value;
      }
    }

    for (const attribute of Array.from(element.attributes)) {
      if (/^(?:href|hlink|data-)?(?:href|url)$/i.test(attribute.name) &&
        attribute.value.trim()) {
        return attribute.value.trim();
      }
    }

    return "";
  };

  parsed.body.querySelectorAll<HTMLElement>("button, [role='button']").forEach((element) => {
    const href = findWordLink(element);
    const replacement = parsed.createElement(href ? "a" : "strong");
    if (href) {
      replacement.setAttribute("href", href);
    }
    replacement.innerHTML = element.innerHTML;
    element.replaceWith(replacement);
  });

  parsed.body.querySelectorAll<HTMLElement>("a").forEach((anchor) => {
    const href = anchor.getAttribute("href")?.trim();
    if (href && isSafeBlogLink(href)) {
      anchor.setAttribute("href", href);
    } else {
      anchor.replaceWith(...Array.from(anchor.childNodes));
    }
  });

  Array.from(parsed.body.querySelectorAll<HTMLElement>("*")).reverse().forEach((element) => {
    if (element.querySelector("a")) {
      return;
    }

    const href = findWordLink(element);
    const text = element.textContent?.trim();
    if (!href || !text || !isSafeBlogLink(href)) {
      return;
    }

    if (!["P", "DIV", "SPAN", "STRONG", "EM", "TD", "TH"].includes(element.tagName) &&
      !/^V:[A-Z]+$/i.test(element.tagName)) {
      return;
    }

    const anchor = parsed.createElement("a");
    anchor.setAttribute("href", href);
    while (element.firstChild) {
      anchor.appendChild(element.firstChild);
    }

    if (element.tagName === "P" || /^V:/i.test(element.tagName)) {
      const paragraph = parsed.createElement("p");
      paragraph.appendChild(anchor);
      element.replaceWith(paragraph);
    } else {
      element.replaceWith(anchor);
    }
  });

  parsed.body.querySelectorAll<HTMLElement>("v\\:shape, v\\:rect, v\\:roundrect").forEach((shape) => {
    const text = shape.textContent?.trim();
    const link = shape.querySelector("a");
    if (text) {
      if (link) {
        const replacement = parsed.createElement("p");
        const safeLink = link.cloneNode(true) as HTMLAnchorElement;
        replacement.appendChild(safeLink);
        shape.replaceWith(replacement);
      } else {
        const paragraph = parsed.createElement("p");
        paragraph.textContent = text;
        shape.replaceWith(paragraph);
      }
    } else {
      shape.remove();
    }
  });

  applyWordStyles(parsed);
  preserveWordInlineFormatting(parsed);
  parsed
    .querySelectorAll("style, script, meta, link, xml")
    .forEach((element) => element.remove());

  Array.from(parsed.body.querySelectorAll("p")).forEach((paragraph) => {
    const level = wordHeadingLevel(paragraph);
    if (level) {
      const heading = parsed.createElement(`h${level}`);
      copyWordStyles(paragraph, heading);
      heading.innerHTML = paragraph.innerHTML;
      paragraph.replaceWith(heading);
    }
  });

  convertWordLists(parsed.body, parsed);

  return parsed.body.innerHTML;
}

function ToolbarButton({
  label,
  active = false,
  onClick,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={label}
      aria-pressed={active}
      className={`min-h-9 rounded-sm border px-2.5 text-xs font-medium transition-colors ${
        active
          ? "border-brand-gold bg-brand-navy text-white"
          : "border-brand-border bg-white text-brand-navy hover:bg-brand-offwhite"
      }`}
      onClick={onClick}
      onMouseDown={(event) => event.preventDefault()}
      title={label}
      type="button"
    >
      {label}
    </button>
  );
}

function addLink(editor: Editor, language: AdminLanguage) {
  const existingHref = editor.getAttributes("link").href as string | undefined;
  const href = window.prompt(translateAdminText(language, "Enter link URL"), existingHref ?? "");
  if (href === null) {
    return;
  }

  if (!href.trim()) {
    editor.chain().focus().unsetLink().run();
    return;
  }

  if (!isSafeBlogLink(href)) {
    window.alert(translateAdminText(language, "Enter a valid http, https, mailto, tel, or relative link."));
    return;
  }

  editor.chain().focus().setLink({ href: href.trim() }).run();
}

export default function BlogRichTextEditor({
  initialContent,
  fieldName = "body",
  language = "de",
}: {
  initialContent: BlogDocument;
  fieldName?: string;
  language?: AdminLanguage;
}) {
  const [content, setContent] = useState(initialContent);
  const editor = useEditor({
    extensions: editorExtensions,
    content: initialContent,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class:
          "blog-rich-editor-content min-h-64 px-4 py-3 text-sm leading-7 text-brand-darkmuted outline-none",
      },
      transformPastedHTML: transformWordPaste,
    },
    onUpdate: ({ editor: currentEditor }) => {
      setContent(currentEditor.getJSON() as BlogDocument);
    },
  });
  const active = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => ({
      heading1: currentEditor?.isActive("heading", { level: 1 }) ?? false,
      heading2: currentEditor?.isActive("heading", { level: 2 }) ?? false,
      heading3: currentEditor?.isActive("heading", { level: 3 }) ?? false,
      paragraph: currentEditor?.isActive("paragraph") ?? false,
      bold: currentEditor?.isActive("bold") ?? false,
      italic: currentEditor?.isActive("italic") ?? false,
      bulletList: currentEditor?.isActive("bulletList") ?? false,
      orderedList: currentEditor?.isActive("orderedList") ?? false,
      link: currentEditor?.isActive("link") ?? false,
      alignLeft: currentEditor?.isActive({ textAlign: "left" }) ?? false,
      alignCenter: currentEditor?.isActive({ textAlign: "center" }) ?? false,
      alignRight: currentEditor?.isActive({ textAlign: "right" }) ?? false,
      justify: currentEditor?.isActive({ textAlign: "justify" }) ?? false,
    }),
  });

  return (
    <div className="overflow-hidden rounded-sm border border-brand-border bg-white focus-within:border-brand-gold focus-within:ring-2 focus-within:ring-brand-gold/20">
      <input name={fieldName} type="hidden" value={JSON.stringify(content)} />
      <div
        aria-label={translateAdminText(language, "Rich text formatting")}
        className="flex flex-wrap gap-1 border-b border-brand-border bg-brand-offwhite p-2"
        role="toolbar"
      >
        <ToolbarButton
          active={active?.heading1}
          label={translateAdminText(language, "Heading 1")}
          onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()}
        />
        <ToolbarButton
          active={active?.heading2}
          label={translateAdminText(language, "Heading 2")}
          onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
        />
        <ToolbarButton
          active={active?.heading3}
          label={translateAdminText(language, "Heading 3")}
          onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
        />
        <ToolbarButton
          active={active?.paragraph}
          label={translateAdminText(language, "Paragraph")}
          onClick={() => editor?.chain().focus().setParagraph().run()}
        />
        <ToolbarButton
          active={active?.bold}
          label={translateAdminText(language, "Bold")}
          onClick={() => editor?.chain().focus().toggleBold().run()}
        />
        <ToolbarButton
          active={active?.italic}
          label={translateAdminText(language, "Italic")}
          onClick={() => editor?.chain().focus().toggleItalic().run()}
        />
        <ToolbarButton
          active={active?.bulletList}
          label={translateAdminText(language, "Bullet list")}
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
        />
        <ToolbarButton
          active={active?.orderedList}
          label={translateAdminText(language, "Numbered list")}
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
        />
        <ToolbarButton
          label={translateAdminText(language, "Table")}
          onClick={() =>
            editor
              ?.chain()
              .focus()
              .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
              .run()
          }
        />
        <ToolbarButton
          active={active?.link}
          label={translateAdminText(language, "Link")}
          onClick={() => editor && addLink(editor, language)}
        />
        <ToolbarButton
          active={active?.alignLeft}
          label={translateAdminText(language, "Align left")}
          onClick={() => editor?.chain().focus().setTextAlign("left").run()}
        />
        <ToolbarButton
          active={active?.alignCenter}
          label={translateAdminText(language, "Align center")}
          onClick={() => editor?.chain().focus().setTextAlign("center").run()}
        />
        <ToolbarButton
          active={active?.alignRight}
          label={translateAdminText(language, "Align right")}
          onClick={() => editor?.chain().focus().setTextAlign("right").run()}
        />
        <ToolbarButton
          active={active?.justify}
          label={translateAdminText(language, "Justify")}
          onClick={() => editor?.chain().focus().setTextAlign("justify").run()}
        />
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
