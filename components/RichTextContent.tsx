import type { CSSProperties, ReactNode } from "react";
import {
  isSafeBlogLink,
  type BlogDocument,
  type BlogNode,
} from "@/lib/blog-content";

function nodeStyle(node: BlogNode): CSSProperties {
  const attrs = node.attrs ?? {};
  const style: CSSProperties = {};

  if (
    attrs.textAlign === "left" ||
    attrs.textAlign === "center" ||
    attrs.textAlign === "right" ||
    attrs.textAlign === "justify"
  ) {
    style.textAlign = attrs.textAlign;
  }

  if (typeof attrs.marginTop === "string") {
    style.marginTop = attrs.marginTop;
  }
  if (typeof attrs.marginBottom === "string") {
    style.marginBottom = attrs.marginBottom;
  }
  if (typeof attrs.lineHeight === "string") {
    style.lineHeight = attrs.lineHeight;
  }

  return style;
}

function renderText(node: BlogNode): ReactNode {
  let content: ReactNode = node.text ?? "";

  for (const mark of node.marks ?? []) {
    if (mark.type === "bold") {
      content = <strong>{content}</strong>;
    } else if (mark.type === "italic") {
      content = <em>{content}</em>;
    } else if (mark.type === "underline") {
      content = <u>{content}</u>;
    } else if (mark.type === "strike") {
      content = <s>{content}</s>;
    } else if (
      mark.type === "link" &&
      isSafeBlogLink(mark.attrs?.href)
    ) {
      content = (
        <a
          href={mark.attrs.href.trim()}
          rel="noopener noreferrer"
          target="_blank"
        >
          {content}
        </a>
      );
    }
  }

  return content;
}

function renderNode(node: BlogNode, key: number): ReactNode {
  if (node.type === "text") {
    return <span key={key}>{renderText(node)}</span>;
  }

  if (node.type === "hardBreak") {
    return <br key={key} />;
  }

  const children = (node.content ?? []).map((child, index) =>
    renderNode(child, index),
  );
  const style = nodeStyle(node);

  if (node.type === "paragraph") {
    return (
      <p className="whitespace-pre-wrap" key={key} style={style}>
        {children}
      </p>
    );
  }

  if (node.type === "heading") {
    const level = node.attrs?.level;
    if (level === 2) {
      return (
        <h3
          className="pt-2 font-serif text-xl font-semibold leading-tight text-brand-navy sm:text-2xl"
          key={key}
          style={style}
        >
          {children}
        </h3>
      );
    }
    if (level === 3) {
      return (
        <h4
          className="pt-1 font-serif text-lg font-semibold leading-tight text-brand-navy sm:text-xl"
          key={key}
          style={style}
        >
          {children}
        </h4>
      );
    }
    return (
      <h2
        className="pt-3 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl"
        key={key}
        style={style}
      >
        {children}
      </h2>
    );
  }

  if (node.type === "bulletList") {
    return (
      <ul className="list-disc space-y-2 pl-6" key={key} style={style}>
        {children}
      </ul>
    );
  }

  if (node.type === "orderedList") {
    const start = node.attrs?.start;
    return (
      <ol
        className="list-decimal space-y-2 pl-6"
        key={key}
        start={typeof start === "number" ? start : undefined}
        style={style}
      >
        {children}
      </ol>
    );
  }

  if (node.type === "listItem") {
    return (
      <li key={key} style={style}>
        {children}
      </li>
    );
  }

  if (node.type === "table") {
    return (
      <div className="overflow-x-auto" key={key}>
        <table className="w-full border-collapse border border-brand-border text-sm">
          <tbody>{children}</tbody>
        </table>
      </div>
    );
  }

  if (node.type === "tableRow") {
    return <tr key={key}>{children}</tr>;
  }

  if (node.type === "tableHeader") {
    return (
      <th
        className="border border-brand-border bg-brand-offwhite px-3 py-2 text-left font-semibold text-brand-navy"
        key={key}
      >
        {children}
      </th>
    );
  }

  if (node.type === "tableCell") {
    return (
      <td className="border border-brand-border px-3 py-2" key={key}>
        {children}
      </td>
    );
  }

  return <>{children}</>;
}

export default function RichTextContent({
  document,
}: {
  document: BlogDocument;
}) {
  return (
    <div className="mt-8 space-y-5 text-base leading-8 text-brand-darkmuted">
      {document.content.map((node, index) => renderNode(node, index))}
    </div>
  );
}
