const homepagePhotoVariants: Record<string, string> = {
  "/img/focused-office-discussion.png":
    "/img/focused-office-discussion.webp",
  "/img/waterfront-office-meeting-dialogue.png":
    "/img/waterfront-office-meeting-dialogue.webp",
  "/img/executive-boardroom-discussion.png":
    "/img/executive-boardroom-discussion.webp",
  "/img/strategische-neuausrichtung-im-konferenzraum-1.png":
    "/img/strategische-neuausrichtung-im-konferenzraum-1.webp",
  "/img/corporate-strategy-meeting-and-action-plan-1.png":
    "/img/corporate-strategy-meeting-and-action-plan-1.webp",
  "/img/creative-collaboration-at-the-idea-board.png":
    "/img/creative-collaboration-at-the-idea-board.webp",
  "/img/collaborative-office-document-review.png":
    "/img/collaborative-office-document-review.webp",
  "/img/modern-office-presentation-around-the-table-1.png":
    "/img/modern-office-presentation-around-the-table-1.webp",
  "/img/modern-canal-side-office-building.png":
    "/img/modern-canal-side-office-building.webp",
  "/img/warm-minimalist-consultation-around-table.png":
    "/img/warm-minimalist-consultation-around-table.webp",
};

export function homeCopy(
  content: Record<string, string>,
  key: string,
  fallback: string,
) {
  return content[key] ?? fallback;
}

export function homeImage(
  content: Record<string, string>,
  key: string,
  fallback: string,
) {
  const image = homeCopy(content, key, fallback);
  const suffixIndex = image.search(/[?#]/);
  const path = suffixIndex < 0 ? image : image.slice(0, suffixIndex);
  const normalizedPath = path
    .replace(/%20/gi, " ")
    .replace(/%28/gi, "(")
    .replace(/%29/gi, ")");
  const optimizedPath = homepagePhotoVariants[normalizedPath];

  return optimizedPath
    ? `${optimizedPath}${suffixIndex < 0 ? "" : image.slice(suffixIndex)}`
    : image;
}
