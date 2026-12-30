const digistoreHosts = ["digistore24.com", "checkout-ds24.com"];

/** @param {string} value */
export function isValidEbookCheckoutUrl(value) {
  if (!value || value !== value.trim()) return false;

  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase();
    const isDigistoreHost = digistoreHosts.some(
      (host) => hostname === host || hostname.endsWith(`.${host}`),
    );

    return (
      url.protocol === "https:" &&
      !url.port &&
      !url.username &&
      !url.password &&
      isDigistoreHost
    );
  } catch {
    return false;
  }
}
