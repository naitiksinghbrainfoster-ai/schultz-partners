"use server";

import { createTransport } from "nodemailer";
import {
  isContactRecipient,
  type ContactActionState,
} from "@/lib/contact";

const formSubjects: Record<string, string> = {
  contact_message: "Vertrauliche Kontaktanfrage",
  contact_callback: "Bitte um Rückruf",
  homepage_contact: "Kontaktanfrage über die Website",
  pmi_contact: "Vertrauliche Anfrage zur Post Merger Integration",
  strategy_callback: "Vertraulicher Rückruf zur Strategieberatung",
  career_inquiry: "Vertrauliche Karriereberatungsanfrage",
  executive_search_inquiry: "Vertrauliche Executive-Search-Anfrage",
};

const requiredFields: Record<string, string[]> = {
  contact_message: ["Name", "E-Mail", "Nachricht"],
  contact_callback: [
    "Vorname",
    "Nachname",
    "Telefonnummer",
    "Gewünschter Zeitpunkt",
  ],
  homepage_contact: [
    "Vorname",
    "Nachname",
    "E-Mail",
    "Beratungsbereich",
    "Nachricht",
  ],
  pmi_contact: ["Vollständiger Name", "Telefonnummer", "E-Mail-Adresse"],
  strategy_callback: ["Name / Position", "Telefonnummer oder E-Mail"],
  career_inquiry: ["Name", "E-Mail", "Telefonnummer"],
  executive_search_inquiry: ["Name / Ansprechpartner", "Unternehmen", "E-Mail"],
};

const deliveryError =
  "Ihre Anfrage konnte gerade nicht versendet werden. Bitte versuchen Sie es später erneut oder rufen Sie uns an.";

function isEmail(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function sendContactEmail(
  _previousState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim()) {
    return {
      status: "error",
      message: "Die Anfrage konnte nicht verarbeitet werden.",
    };
  }

  const formType = formData.get("formType");
  const subject =
    typeof formType === "string" ? formSubjects[formType] : undefined;
  const requiredFormFields =
    typeof formType === "string" ? requiredFields[formType] : undefined;
  const recipient = formData.get("recipient");
  if (!subject || !requiredFormFields || !isContactRecipient(recipient)) {
    return {
      status: "error",
      message: "Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut.",
    };
  }

  const hasMissingField = requiredFormFields.some((key) => {
    const value = formData.get(key);
    return typeof value !== "string" || !value.trim();
  });
  if (hasMissingField) {
    return {
      status: "error",
      message: "Bitte füllen Sie alle Pflichtfelder aus.",
    };
  }

  if (formData.get("Einwilligung Datenschutz") !== "Ja") {
    return {
      status: "error",
      message: "Bitte bestätigen Sie die Datenschutzhinweise.",
    };
  }

  const fields: string[] = [];
  let totalLength = 0;
  let replyTo = "";

  for (const [key, value] of formData.entries()) {
    if (
      typeof value !== "string" ||
      key === "recipient" ||
      key === "formType" ||
      key === "website" ||
      key === "Einwilligung Datenschutz" ||
      key.startsWith("$ACTION_")
    ) {
      continue;
    }

    const text = value.trim();
    totalLength += key.length + text.length;
    if (text.length > 5000 || totalLength > 12000) {
      return {
        status: "error",
        message: "Ihre Nachricht ist zu lang. Bitte kürzen Sie Ihre Angaben.",
      };
    }

    if ((key === "E-Mail" || key === "E-Mail-Adresse") && text) {
      if (!isEmail(text)) {
        return {
          status: "error",
          message: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
        };
      }
      replyTo = text;
    }
    if (key === "Telefonnummer oder E-Mail" && isEmail(text)) {
      replyTo = text;
    }
    if (text) fields.push(`${key}: ${text}`);
  }

  const emailOptional =
    formType === "contact_callback" || formType === "strategy_callback";
  if ((!emailOptional && !replyTo) || fields.length === 0) {
    return {
      status: "error",
      message: "Bitte geben Sie Ihren Namen und eine gültige E-Mail-Adresse an.",
    };
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  if (
    !host ||
    !Number.isInteger(port) ||
    (port !== 465 && port !== 587) ||
    !user ||
    !password
  ) {
    console.error("Contact email delivery is not configured.");
    return { status: "error", message: deliveryError };
  }

  try {
    const transporter = createTransport({
      host,
      port,
      secure: port === 465,
      requireTLS: port === 587,
      auth: { user, pass: password },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
    });
    await transporter.sendMail({
      from: { name: "Schultz & Partner", address: user },
      to: recipient,
      subject,
      text: fields.join("\n\n"),
      ...(replyTo ? { replyTo } : {}),
    });
  } catch (error) {
    console.error("Contact email delivery request failed.", error);
    return { status: "error", message: deliveryError };
  }

  return {
    status: "success",
    message: "Vielen Dank. Ihre Anfrage wurde direkt an den Ansprechpartner gesendet.",
  };
}
