import { readdir, stat, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const publicRoot = join(process.cwd(), "public");
const outputPath = join(process.cwd(), "lib", "media-assets.generated.json");
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".svg", ".gif"]);
const videoExtensions = new Set([".mp4", ".webm", ".mov", ".m4v", ".ogv"]);
const legacyImageNames = new Map([
  ["collaborative-office-document-review.png", "Collaborative Office Document Review.png"],
  ["collaborative-office-document-review.webp", "Collaborative Office Document Review.webp"],
  ["corporate-strategy-meeting-and-action-plan-1.png", "Corporate Strategy Meeting and Action Plan (1).png"],
  ["corporate-strategy-meeting-and-action-plan-1.webp", "Corporate Strategy Meeting and Action Plan (1).webp"],
  ["creative-collaboration-at-the-idea-board.png", "Creative Collaboration at the Idea Board.png"],
  ["creative-collaboration-at-the-idea-board.webp", "Creative Collaboration at the Idea Board.webp"],
  ["dusk-waterfront-executive-meeting.png", "Dusk Waterfront Executive Meeting.png"],
  ["dusk-waterfront-executive-meeting-2.png", "Dusk Waterfront Executive Meeting2.png"],
  ["executive-boardroom-discussion.png", "Executive Boardroom Discussion.png"],
  ["executive-boardroom-discussion.webp", "Executive Boardroom Discussion.webp"],
  ["focused-office-discussion.png", "Focused Office Discussion.png"],
  ["focused-office-discussion.webp", "Focused Office Discussion.webp"],
  ["modern-canal-side-office-building.png", "Modern Canal-Side Office Building.png"],
  ["modern-canal-side-office-building.webp", "Modern Canal-Side Office Building.webp"],
  ["modern-office-presentation-around-the-table-1.png", "Modern Office Presentation Around the Table (1).png"],
  ["modern-office-presentation-around-the-table-1.webp", "Modern Office Presentation Around the Table (1).webp"],
  ["post-merger-integration-ablaufmodell-1-1.png", "Post-Merger-Integration-Ablaufmodell (1) (1).png"],
  ["professional-portrait-by-a-bright-window.png", "Professional Portrait by a Bright Window.png"],
  ["professional-portrait-by-a-bright-window.webp", "Professional Portrait by a Bright Window.webp"],
  ["strategische-neuausrichtung-im-konferenzraum-1.png", "Strategische Neuausrichtung im Konferenzraum (1).png"],
  ["strategische-neuausrichtung-im-konferenzraum-1.webp", "Strategische Neuausrichtung im Konferenzraum (1).webp"],
  ["warm-minimalist-consultation-around-table.png", "Warm Minimalist Consultation Around Table.png"],
  ["warm-minimalist-consultation-around-table.webp", "Warm Minimalist Consultation Around Table.webp"],
  ["waterfront-office-meeting-dialogue.png", "Waterfront Office Meeting Dialogue.png"],
  ["waterfront-office-meeting-dialogue.webp", "Waterfront Office Meeting Dialogue.webp"],
  ["waterfront-office-meeting-dialogue-2.png", "Waterfront Office Meeting Dialogue2.png"],
  ["white-serif-s-on-navy-blue.png", "White Serif S on Navy Blue.png"],
]);
const assets = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const absolutePath = join(directory, entry.name);

    if (entry.isDirectory()) {
      await walk(absolutePath);
      continue;
    }

    const extension = entry.name.slice(entry.name.lastIndexOf(".")).toLowerCase();
    if (!imageExtensions.has(extension) && !videoExtensions.has(extension)) continue;

    const file = await stat(absolutePath);
    assets.push({
      path: relative(publicRoot, absolutePath).split(sep).join("/"),
      size: file.size,
      updatedAt: (file.birthtimeMs ? file.birthtime : file.mtime).toISOString(),
      ...(legacyImageNames.has(entry.name)
        ? { legacyPaths: [`img/${legacyImageNames.get(entry.name)}`] }
        : {}),
    });
  }
}

await walk(publicRoot);
assets.sort((left, right) => left.path.localeCompare(right.path));
await writeFile(outputPath, `${JSON.stringify(assets, null, 2)}\n`, "utf8");
