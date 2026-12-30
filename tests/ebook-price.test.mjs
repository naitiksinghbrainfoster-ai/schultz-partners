import assert from "node:assert/strict";
import test from "node:test";
import {
  formatEbookPrice,
  formatEbookPriceInput,
  parseEbookPrice,
} from "../lib/ebook-price.mjs";

test("parses non-negative EUR prices with comma or dot decimals into cents", () => {
  assert.equal(parseEbookPrice("19,99"), 1999);
  assert.equal(parseEbookPrice("19.99"), 1999);
  assert.equal(parseEbookPrice("0"), 0);
});

test("rejects negative, malformed, over-precision, and out-of-range prices", () => {
  assert.equal(parseEbookPrice("-1"), null);
  assert.equal(parseEbookPrice("19,999"), null);
  assert.equal(parseEbookPrice("1.000,00"), null);
  assert.equal(parseEbookPrice("21474836,48"), null);
  assert.equal(parseEbookPrice(""), null);
});

test("formats prices for public cards and admin editing in German EUR format", () => {
  assert.equal(formatEbookPrice(1999), "19,99 €");
  assert.equal(formatEbookPriceInput(1999), "19,99");
});
