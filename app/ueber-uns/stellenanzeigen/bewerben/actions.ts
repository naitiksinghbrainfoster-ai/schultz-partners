"use server";

import { Buffer } from "node:buffer";
import { createTransport } from "nodemailer";
import { getJobPost } from "@/lib/job-listings";

type JobApplicationState = {
  status: "idle" | "success" | "error";
  message: string;
};

const errorMessage =
  "Ihre Bewerbung konnte gerade nicht versendet werden. Bitte versuchen Sie es später erneut oder kontaktieren Sie uns telefonisch.";
const maxAttachmentCount = 5;
const maxAttachmentBytes = 4 * 1024 * 1024;
const allowedAttachmentTypes = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/png",
]);

function field(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function safeFilename(filename: string) {
  return filename.replace(/[\r\n\\/]/g, "_").slice(0, 120) || "attachment";
}

export async function sendJobApplication(
  _previousState: JobApplicationState,
  formData: FormData,
): Promise<JobApplicationState> {
  const honeypot = field(formData, "website");
  if (honeypot) {
    return {
      status: "error",
      message: "Die Bewerbung konnte nicht verarbeitet werden.",
    };
  }

  const isInitiative = formData.get("applicationType") === "initiative";
  let applicationTitle: string;
  if (isInitiative) {
    applicationTitle = "Initiativbewerbung";
  } else {
    const jobSlug = field(formData, "jobSlug");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(jobSlug)) {
      return {
        status: "error",
        message: "Bitte wählen Sie eine gültige Stellenanzeige aus.",
      };
    }

    let job;
    try {
      job = await getJobPost(jobSlug);
    } catch (error) {
      console.error("Could not verify job application target.", error);
      return {
        status: "error",
        message: "Die Stellenanzeige konnte gerade nicht geprüft werden.",
      };
    }

    if (!job) {
      return {
        status: "error",
        message: "Diese Stellenanzeige ist nicht mehr verfügbar.",
      };
    }
    applicationTitle = job.title;
  }

  const firstName = field(formData, "firstName");
  const lastName = field(formData, "lastName");
  const phone = field(formData, "phone");
  const email = field(formData, "email");
  const linkedIn = field(formData, "linkedIn");

  if (!firstName || !lastName || !email) {
    return {
      status: "error",
      message: "Bitte füllen Sie alle Pflichtfelder aus.",
    };
  }

  if (
    firstName.length > 100 ||
    lastName.length > 100 ||
    phone.length > 50 ||
    linkedIn.length > 500 ||
    !isValidEmail(email)
  ) {
    return {
      status: "error",
      message: "Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut.",
    };
  }

  if (linkedIn) {
    try {
      const linkedInUrl = new URL(linkedIn);
      if (
        linkedInUrl.protocol !== "https:" ||
        !(
          linkedInUrl.hostname === "linkedin.com" ||
          linkedInUrl.hostname.endsWith(".linkedin.com")
        )
      ) {
        return {
          status: "error",
          message: "Bitte geben Sie einen gültigen LinkedIn-Profillink an.",
        };
      }
    } catch {
      return {
        status: "error",
        message: "Bitte geben Sie einen gültigen LinkedIn-Profillink an.",
      };
    }
  }

  if (formData.get("privacyConsent") !== "on") {
    return {
      status: "error",
      message: "Bitte bestätigen Sie die Datenschutzhinweise.",
    };
  }

  const files: File[] = [];
  for (const value of formData.getAll("attachments")) {
    if (typeof value === "string") {
      if (value.trim()) {
        return {
          status: "error",
          message: "Bitte laden Sie nur zulässige Bewerbungsdateien hoch.",
        };
      }
      continue;
    }

    if (value.size === 0) {
      continue;
    }

    if (!allowedAttachmentTypes.has(value.type)) {
      return {
        status: "error",
        message: "Erlaubt sind PDF-, Word-, JPG- und PNG-Dateien.",
      };
    }

    files.push(value);
  }

  if (files.length > maxAttachmentCount) {
    return {
      status: "error",
      message: `Bitte laden Sie höchstens ${maxAttachmentCount} Dateien hoch.`,
    };
  }

  const totalAttachmentBytes = files.reduce((total, file) => total + file.size, 0);
  if (totalAttachmentBytes > maxAttachmentBytes) {
    return {
      status: "error",
      message: "Ihre Anhänge dürfen zusammen höchstens 4 MB groß sein.",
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
    console.error("Job application email delivery is not configured.");
    return { status: "error", message: errorMessage };
  }

  const text = [
    `Stellenanzeige: ${applicationTitle}`,
    `Vorname: ${firstName}`,
    `Nachname: ${lastName}`,
    `Telefon: ${phone || "Nicht angegeben"}`,
    `E-Mail: ${email}`,
    `LinkedIn-Profil: ${linkedIn || "Nicht angegeben"}`,
  ].join("\n\n");

  try {
    const attachments = await Promise.all(
      files.map(async (file) => ({
        filename: safeFilename(file.name),
        content: Buffer.from(await file.arrayBuffer()),
        contentType: file.type,
      })),
    );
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
      to: "bewerbung@schultz-partners.de",
      subject: `Bewerbung: ${applicationTitle}`,
      text,
      replyTo: email,
      attachments,
    });
  } catch (error) {
    console.error("Job application email delivery request failed.", error);
    return { status: "error", message: errorMessage };
  }

  return {
    status: "success",
    message: "Vielen Dank für Ihre Bewerbung. Wir melden uns bei Ihnen.",
  };
}
