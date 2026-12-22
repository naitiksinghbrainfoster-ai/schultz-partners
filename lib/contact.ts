export const contactRecipients = [
  "hamburg@schultz-partners.de",
  "bremen@schultz-partners.de",
  "s.schultz@schultz-partners.de",
  "j.schultz@schultz-partners.de",
  "info@schultz-partners.de",
] as const;

export type ContactRecipient = (typeof contactRecipients)[number];

export const defaultContactRecipient: ContactRecipient =
  "info@schultz-partners.de";

const contactRecipientSet: ReadonlySet<string> = new Set(contactRecipients);

export function isContactRecipient(
  value: unknown,
): value is ContactRecipient {
  return typeof value === "string" && contactRecipientSet.has(value);
}

export function contactFormHref(recipient: string) {
  const selectedRecipient = isContactRecipient(recipient)
    ? recipient
    : defaultContactRecipient;

  return `/kontakt?to=${encodeURIComponent(selectedRecipient)}#anfrageformular`;
}

export type ContactActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

export const initialContactActionState: ContactActionState = {
  status: "idle",
  message: "",
};
