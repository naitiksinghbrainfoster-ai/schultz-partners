export function homeCopy(
  content: Record<string, string>,
  key: string,
  fallback: string,
) {
  return content[key] ?? fallback;
}
