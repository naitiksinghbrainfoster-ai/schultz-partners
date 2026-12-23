export type BlogContentBlock = {
  type: "heading" | "paragraph";
  content: string;
};

export type BlogNode = {
  type: string;
  attrs?: Record<string, unknown>;
  content?: BlogNode[];
  text?: string;
  marks?: BlogMark[];
};

export type BlogMark = {
  type: string;
  attrs?: Record<string, unknown>;
};

export type BlogDocument = {
  type: "doc";
  content: BlogNode[];
};

export function createEmptyBlogDocument(): BlogDocument {
  return { type: "doc", content: [{ type: "paragraph" }] };
}

export function hasBlogContent(document: BlogDocument) {
  function hasText(node: BlogNode): boolean {
    return Boolean(node.text?.trim()) || Boolean(node.content?.some(hasText));
  }

  return document.content.some(hasText);
}

export function blogDocumentToText(document: BlogDocument) {
  function nodeText(node: BlogNode): string {
    if (node.type === "hardBreak") {
      return "\n";
    }

    const text =
      node.type === "text"
        ? node.text ?? ""
        : (node.content ?? []).map(nodeText).join("");

    return ["paragraph", "heading", "listItem"].includes(node.type)
      ? `${text}\n`
      : text;
  }

  return document.content
    .map(nodeText)
    .join("")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const textAlignments = new Set(["left", "center", "right", "justify"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isBlogContentBlock(value: unknown): value is BlogContentBlock {
  return (
    isRecord(value) &&
    (value.type === "heading" || value.type === "paragraph") &&
    typeof value.content === "string"
  );
}

export function isSafeBlogLink(value: unknown): value is string {
  if (typeof value !== "string") {
    return false;
  }

  const href = value.trim();
  if (!href || /[\u0000-\u001f\u007f]/.test(href) || href.startsWith("//")) {
    return false;
  }

  if (/^[a-z][a-z\d+.-]*:/i.test(href) && !/^(https?:|mailto:|tel:)/i.test(href)) {
    return false;
  }

  return true;
}

function normalizeMarks(value: unknown): BlogMark[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.flatMap((mark): BlogMark[] => {
    if (!isRecord(mark)) {
      return [];
    }

    if (
      mark.type === "bold" ||
      mark.type === "italic" ||
      mark.type === "underline" ||
      mark.type === "strike"
    ) {
      return [{ type: mark.type }];
    }

    if (mark.type === "link" && isRecord(mark.attrs)) {
      const href = mark.attrs.href;
      return isSafeBlogLink(href)
        ? [{ type: "link", attrs: { href: href.trim() } }]
        : [];
    }

    return [];
  });
}

function hasNodeText(node: BlogNode): boolean {
  return Boolean(node.text?.trim()) || Boolean(node.content?.some(hasNodeText));
}

function normalizeChildren(values: unknown[]): BlogNode[] {
  return values.flatMap((value): BlogNode[] => {
    const node = normalizeNode(value);
    if (node) {
      return [node];
    }

    return isRecord(value) && Array.isArray(value.content)
      ? normalizeChildren(value.content)
      : [];
  }).filter(
    (node) =>
      !["paragraph", "heading"].includes(node.type) || hasNodeText(node),
  );
}

function normalizeNode(value: unknown): BlogNode | null {
  if (!isRecord(value) || typeof value.type !== "string") {
    return null;
  }

  const type = value.type;
  if (type === "text") {
    if (typeof value.text !== "string") {
      return null;
    }

    const marks = normalizeMarks(value.marks);
    return marks.length
      ? { type, text: value.text, marks }
      : { type, text: value.text };
  }

  if (type === "hardBreak") {
    return { type };
  }

  if (
    ![
      "paragraph",
      "heading",
      "bulletList",
      "orderedList",
      "listItem",
      "table",
      "tableRow",
      "tableHeader",
      "tableCell",
    ].includes(type)
  ) {
    return null;
  }

  const node: BlogNode = { type };
  const attrs: Record<string, unknown> = {};

  if (isRecord(value.attrs)) {
    const alignment = value.attrs.textAlign;
    if (
      typeof alignment === "string" &&
      textAlignments.has(alignment)
    ) {
      attrs.textAlign = alignment;
    }

    if (type === "heading") {
      const level = value.attrs.level;
      attrs.level =
        typeof level === "number" && [1, 2, 3].includes(level) ? level : 1;
    }

    if (type === "orderedList") {
      const start = value.attrs.start;
      if (typeof start === "number" && Number.isInteger(start) && start > 1) {
        attrs.start = start;
      }
    }
  }

  if (Object.keys(attrs).length) {
    node.attrs = attrs;
  }

  if (Array.isArray(value.content)) {
    node.content = normalizeChildren(value.content);
  }

  return node;
}

function normalizeHeadingHierarchy(content: BlogNode[]) {
  let firstLevel = Number.POSITIVE_INFINITY;

  const findFirstLevel = (node: BlogNode) => {
    if (node.type === "heading" && typeof node.attrs?.level === "number") {
      firstLevel = Math.min(firstLevel, node.attrs.level);
    }
    node.content?.forEach(findFirstLevel);
  };
  content.forEach(findFirstLevel);

  if (!Number.isFinite(firstLevel) || firstLevel <= 1) {
    return content;
  }

  const levelOffset = firstLevel - 1;
  const shiftLevels = (node: BlogNode): BlogNode => ({
    ...node,
    ...(node.type === "heading"
      ? {
          attrs: {
            ...node.attrs,
            level: Math.max(1, Number(node.attrs?.level ?? 1) - levelOffset),
          },
        }
      : {}),
    ...(node.content ? { content: node.content.map(shiftLevels) } : {}),
  });

  return content.map(shiftLevels);
}

function textContentNodes(text: string): BlogNode[] {
  const lines = text.split(/\r?\n/);
  return lines.flatMap((line, index) => {
    const nodes: BlogNode[] = [];
    if (line) {
      nodes.push({ type: "text", text: line });
    }
    if (index < lines.length - 1) {
      nodes.push({ type: "hardBreak" });
    }
    return nodes;
  });
}

function legacyBlocksToDocument(blocks: BlogContentBlock[]): BlogDocument {
  const content = blocks.map((block): BlogNode => ({
    type: block.type === "heading" ? "heading" : "paragraph",
    ...(block.type === "heading" ? { attrs: { level: 1 } } : {}),
    content: textContentNodes(block.content),
  }));

  return {
    type: "doc",
    content: content.length ? content : createEmptyBlogDocument().content,
  };
}

export function parseBlogContent(body: string): BlogDocument {
  try {
    const parsed: unknown = JSON.parse(body);

    if (
      isRecord(parsed) &&
      parsed.type === "doc" &&
      Array.isArray(parsed.content)
    ) {
      const content = normalizeHeadingHierarchy(
        normalizeChildren(parsed.content),
      );

      return {
        type: "doc",
        content: content.length ? content : createEmptyBlogDocument().content,
      };
    }

    if (Array.isArray(parsed) && parsed.every(isBlogContentBlock)) {
      return legacyBlocksToDocument(parsed);
    }
  } catch (error) {
    if (!(error instanceof SyntaxError)) {
      throw error;
    }
  }

  const paragraphs = body
    .split(/\n\s*\n/)
    .map((content) => content.trim())
    .filter(Boolean)
    .map(
      (content): BlogContentBlock => ({ type: "paragraph", content }),
    );

  return legacyBlocksToDocument(paragraphs);
}
