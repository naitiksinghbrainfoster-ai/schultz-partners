export type RichTextNode = {
  type: string;
  text?: string;
  attrs?: Record<string, unknown>;
  marks?: { type: string; attrs?: Record<string, unknown> }[];
  content?: RichTextNode[];
};

export type DynamicPageCard = {
  id: string;
  title: string;
  description: string;
  mediaType: "image" | "icon";
  image: string;
  imageMediaId?: string;
  icon: string;
};

export type DynamicPageSections = {
  hero: {
    enabled: boolean;
    title: string;
    subtitle: string;
    image: string;
    imageMediaId?: string;
    imagePosition: string;
    ctaText: string;
    ctaUrl: string;
  };
  introduction: {
    enabled: boolean;
    title: string;
    body: RichTextNode;
    image: string;
    imageMediaId?: string;
    imagePosition: "left" | "right";
  };
  services: {
    enabled: boolean;
    title: string;
    description: string;
    cards: DynamicPageCard[];
  };
  cta: {
    enabled: boolean;
    title: string;
    description: string;
    buttonText: string;
    buttonUrl: string;
    backgroundColor: string;
    backgroundImage: string;
    backgroundImageMediaId?: string;
  };
};

export function createEmptyDynamicPageSections(): DynamicPageSections {
  return {
    hero: {
      enabled: true,
      title: "",
      subtitle: "",
      image: "",
      imageMediaId: "",
      imagePosition: "center",
      ctaText: "",
      ctaUrl: "",
    },
    introduction: {
      enabled: true,
      title: "",
      body: { type: "doc", content: [{ type: "paragraph" }] },
      image: "",
      imageMediaId: "",
      imagePosition: "left",
    },
    services: {
      enabled: true,
      title: "",
      description: "",
      cards: [],
    },
    cta: {
      enabled: true,
      title: "",
      description: "",
      buttonText: "",
      buttonUrl: "",
      backgroundColor: "#142238",
      backgroundImage: "",
      backgroundImageMediaId: "",
    },
  };
}

const allowedRichTextNodes = new Set([
  "doc",
  "paragraph",
  "heading",
  "bulletList",
  "orderedList",
  "listItem",
  "blockquote",
  "horizontalRule",
  "hardBreak",
  "text",
]);
const allowedRichTextMarks = new Set(["bold", "italic", "strike", "code", "link"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validRichTextNode(value: unknown, depth = 0): value is RichTextNode {
  if (!isRecord(value) || depth > 12 || !allowedRichTextNodes.has(String(value.type))) {
    return false;
  }
  if (value.type === "text" && typeof value.text !== "string") {
    return false;
  }
  if (
    value.content !== undefined &&
    (!Array.isArray(value.content) ||
      value.content.length > 500 ||
      !value.content.every((node) => validRichTextNode(node, depth + 1)))
  ) {
    return false;
  }
  if (
    value.marks !== undefined &&
    (!Array.isArray(value.marks) ||
      value.marks.some(
        (mark) => !isRecord(mark) || !allowedRichTextMarks.has(String(mark.type)),
      ))
  ) {
    return false;
  }
  return true;
}

export function isSafeDynamicPageUrl(
  value: unknown,
  allowAnchor = true,
): value is string {
  if (
    typeof value !== "string" ||
    value.length > 2048 ||
    value.includes("\\") ||
    /[\u0000-\u001f]/.test(value)
  ) {
    return false;
  }
  if (value === "") return true;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  if (allowAnchor && value.startsWith("#")) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function isShortText(value: unknown, maxLength: number) {
  return typeof value === "string" && value.length <= maxLength;
}

function isOptionalMediaId(value: unknown) {
  return (
    value === undefined ||
    (typeof value === "string" &&
      value.length <= 2048 &&
      !/[\u0000-\u001f]/.test(value))
  );
}

export function validateDynamicPageSections(
  value: unknown,
): value is DynamicPageSections {
  if (!isRecord(value)) return false;
  const { hero, introduction, services, cta } = value;
  if (![hero, introduction, services, cta].every(isRecord)) return false;

  const h = hero as Record<string, unknown>;
  const i = introduction as Record<string, unknown>;
  const s = services as Record<string, unknown>;
  const c = cta as Record<string, unknown>;
  const cards = s.cards;
  return (
    typeof h.enabled === "boolean" &&
    isShortText(h.title, 200) &&
    isShortText(h.subtitle, 1000) &&
    isSafeDynamicPageUrl(h.image, false) &&
    isOptionalMediaId(h.imageMediaId) &&
    ["center", "left", "right", "top", "bottom"].includes(
      String(h.imagePosition),
    ) &&
    isShortText(h.ctaText, 100) &&
    isSafeDynamicPageUrl(h.ctaUrl) &&
    typeof i.enabled === "boolean" &&
    isShortText(i.title, 200) &&
    validRichTextNode(i.body) &&
    isSafeDynamicPageUrl(i.image, false) &&
    isOptionalMediaId(i.imageMediaId) &&
    (i.imagePosition === "left" || i.imagePosition === "right") &&
    typeof s.enabled === "boolean" &&
    isShortText(s.title, 200) &&
    isShortText(s.description, 2000) &&
    Array.isArray(cards) &&
    cards.length <= 30 &&
    new Set(
      cards
        .filter(isRecord)
        .map((card) => String(card.id)),
    ).size === cards.length &&
    cards.every(
      (card) =>
        isRecord(card) &&
        isShortText(card.id, 80) &&
        isShortText(card.title, 200) &&
        isShortText(card.description, 2000) &&
        (card.mediaType === "image" || card.mediaType === "icon") &&
        isSafeDynamicPageUrl(card.image, false) &&
        isOptionalMediaId(card.imageMediaId) &&
        isShortText(card.icon, 80),
    ) &&
    typeof c.enabled === "boolean" &&
    isShortText(c.title, 200) &&
    isShortText(c.description, 2000) &&
    isShortText(c.buttonText, 100) &&
    isSafeDynamicPageUrl(c.buttonUrl) &&
    /^#[0-9a-f]{6}$/i.test(String(c.backgroundColor)) &&
    isSafeDynamicPageUrl(c.backgroundImage, false) &&
    isOptionalMediaId(c.backgroundImageMediaId)
  );
}

export function isSafeDynamicPageId(value: string) {
  return /^dynamic_[a-f0-9-]{36}$/.test(value);
}
