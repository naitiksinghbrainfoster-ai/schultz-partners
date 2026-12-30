const MAX_PRICE_CENTS = 2147483647;

/** @param {string} value */
export function parseEbookPrice(value) {
  const normalized = value.trim().replace(",", ".");
  if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) return null;

  const [euros, fraction = ""] = normalized.split(".");
  const cents = Number(euros) * 100 + Number(fraction.padEnd(2, "0"));
  return Number.isSafeInteger(cents) && cents <= MAX_PRICE_CENTS
    ? cents
    : null;
}

/** @param {number} cents */
export function formatEbookPrice(cents) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

/** @param {number} cents */
export function formatEbookPriceInput(cents) {
  return `${Math.floor(cents / 100)},${String(cents % 100).padStart(2, "0")}`;
}
