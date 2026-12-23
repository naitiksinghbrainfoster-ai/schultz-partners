import {
  DOMParser,
  XMLSerializer,
  type Element as XmlElement,
} from "@xmldom/xmldom";

export const MAX_MEDIA_FILE_SIZE = 10 * 1024 * 1024;

export const MEDIA_TYPES: Record<
  string,
  { extension: string; mimeType: string }
> = {
  ".jpg": { extension: ".jpg", mimeType: "image/jpeg" },
  ".jpeg": { extension: ".jpeg", mimeType: "image/jpeg" },
  ".png": { extension: ".png", mimeType: "image/png" },
  ".webp": { extension: ".webp", mimeType: "image/webp" },
  ".gif": { extension: ".gif", mimeType: "image/gif" },
  ".svg": { extension: ".svg", mimeType: "image/svg+xml" },
};

const allowedElements = new Set([
  "svg",
  "g",
  "path",
  "rect",
  "circle",
  "ellipse",
  "line",
  "polyline",
  "polygon",
  "defs",
  "linearGradient",
  "radialGradient",
  "stop",
  "clipPath",
  "mask",
  "pattern",
  "title",
  "desc",
  "use",
  "symbol",
]);

const allowedAttributes = new Set([
  "xmlns",
  "xmlns:xlink",
  "id",
  "class",
  "role",
  "aria-label",
  "viewBox",
  "width",
  "height",
  "preserveAspectRatio",
  "version",
  "x",
  "y",
  "x1",
  "x2",
  "y1",
  "y2",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "d",
  "points",
  "fill",
  "fill-rule",
  "fill-opacity",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-opacity",
  "opacity",
  "transform",
  "offset",
  "stop-color",
  "stop-opacity",
  "gradientUnits",
  "gradientTransform",
  "clip-path",
  "clip-rule",
  "mask",
  "xlink:href",
  "href",
]);

function sanitizeSvg(source: string) {
  if (/<!DOCTYPE|<!ENTITY/i.test(source)) {
    throw new Error("SVG files must not contain document types or entities.");
  }

  const document = new DOMParser({
    onError(level, message) {
      if (level !== "warning") {
        throw new Error(`Invalid SVG: ${message}`);
      }
    },
  }).parseFromString(source, "image/svg+xml");
  const root = document.documentElement;

  if (!root || root.localName !== "svg") {
    throw new Error("The SVG file does not have an SVG root element.");
  }

  const cleanElement = (element: XmlElement) => {
    if (!allowedElements.has(element.nodeName)) {
      element.parentNode?.removeChild(element);
      return;
    }

    for (let index = element.attributes.length - 1; index >= 0; index -= 1) {
      const attribute = element.attributes.item(index);
      if (!attribute) continue;

      const name = attribute.name;
      const value = attribute.value.trim();
      const isSafeLocalReference =
        (name === "href" || name === "xlink:href") &&
        /^#[a-zA-Z0-9_.:-]+$/.test(value);
      const isSafePaintReference =
        /^(fill|stroke|clip-path|mask)$/.test(name) &&
        /^url\(\s*#[a-zA-Z0-9_.:-]+\s*\)$/.test(value);

      if (
        !allowedAttributes.has(name) ||
        (!isSafeLocalReference &&
          (name === "href" || name === "xlink:href")) ||
        (!isSafePaintReference &&
          /^(fill|stroke|clip-path|mask)$/.test(name) &&
          /url\s*\(/i.test(value))
      ) {
        element.removeAttribute(name);
      }
    }

    for (
      let child = element.firstChild;
      child !== null;
    ) {
      const next = child.nextSibling;
      if (child.nodeType === 1) {
        cleanElement(child as XmlElement);
      } else if (child.nodeType !== 3 && child.nodeType !== 4) {
        element.removeChild(child);
      }
      child = next;
    }
  };

  cleanElement(root);
  if (!root.hasAttribute("xmlns")) {
    root.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  }

  return new XMLSerializer().serializeToString(root);
}

export async function validateMediaUpload(file: File) {
  if (file.size === 0 || file.size > MAX_MEDIA_FILE_SIZE) {
    throw new Error("Images must be between 1 byte and 10 MB.");
  }

  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  const fileType = MEDIA_TYPES[extension];
  if (!fileType || file.type !== fileType.mimeType) {
    throw new Error("Upload a JPG, JPEG, PNG, WebP, GIF, or SVG image.");
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  let content = bytes;

  if (extension === ".jpg" || extension === ".jpeg") {
    if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
      throw new Error("The selected file is not a valid JPEG image.");
    }
  } else if (extension === ".png") {
    if (!bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
      throw new Error("The selected file is not a valid PNG image.");
    }
  } else if (extension === ".webp") {
    if (
      bytes.toString("ascii", 0, 4) !== "RIFF" ||
      bytes.toString("ascii", 8, 12) !== "WEBP"
    ) {
      throw new Error("The selected file is not a valid WebP image.");
    }
  } else if (extension === ".gif") {
    const signature = bytes.toString("ascii", 0, 6);
    if (signature !== "GIF87a" && signature !== "GIF89a") {
      throw new Error("The selected file is not a valid GIF image.");
    }
  } else if (extension === ".svg") {
    content = Buffer.from(sanitizeSvg(new TextDecoder().decode(bytes)));
  }

  return {
    content,
    extension: fileType.extension,
    mimeType: fileType.mimeType,
  };
}
