import assert from "node:assert/strict";
import test from "node:test";
import { isValidEbookCheckoutUrl } from "../lib/ebook-checkout-url.mjs";

test("accepts the Digistore24 checkout product URL", () => {
  const checkoutUrl = "https://www.checkout-ds24.com/product/795116";

  assert.equal(isValidEbookCheckoutUrl(checkoutUrl), true);
});

test("accepts Digistore24's primary checkout domain", () => {
  assert.equal(
    isValidEbookCheckoutUrl("https://www.digistore24.com/product/795116"),
    true,
  );
});

test("rejects unrelated domains and non-HTTPS URLs", () => {
  assert.equal(
    isValidEbookCheckoutUrl("https://checkout-ds24.com.example.org/product/795116"),
    false,
  );
  assert.equal(
    isValidEbookCheckoutUrl("https://digistore24.com.example.org/product/795116"),
    false,
  );
  assert.equal(
    isValidEbookCheckoutUrl("https://www.checkout-ds24.com.example.org/product/795116"),
    false,
  );
  assert.equal(
    isValidEbookCheckoutUrl("http://www.checkout-ds24.com/product/795116"),
    false,
  );
});
