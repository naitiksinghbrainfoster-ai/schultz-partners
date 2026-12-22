import type { Metadata } from "next";
import Script from "next/script";
import ContactQuickActions from "@/components/ContactQuickActions";
import DraftPreviewBanner from "@/components/DraftPreviewBanner";
import ProvenExpertWidget from "@/components/ProvenExpertWidget";
import { getSeoMetadata } from "@/lib/seo-metadata";
import { getPageSeoMetadata } from "@/lib/seo-settings";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await getPageSeoMetadata("/", getSeoMetadata("/"))),
    icons: {
      icon: "/img/White%20Serif%20S%20on%20Navy%20Blue.png",
    },
    verification: {
      google: "1zl18KfgbGGGM6gTDS4TfW-LH1mFtNrMdeFnPWkPuy8",
    },
  };
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.schultz-partners.de/#organization",
      name: "Schultz & Partner",
      legalName: "Schultz & Partner Unternehmens- und Personalberatung",
      url: "https://www.schultz-partners.de/",
      description:
        "Schultz & Partner ist eine auf den Mittelstand ausgerichtete Unternehmens- und Personalberatung mit Schwerpunkten in Executive Search, Headhunting, Restrukturierung, Strategieberatung, Post Merger Integration und Change Management.",
      email: "info@schultz-partners.de",
      telephone: "+49 40 85372226",
      address: [
        {
          "@type": "PostalAddress",
          streetAddress: "Neuer Wall 50",
          postalCode: "20354",
          addressLocality: "Hamburg",
          addressCountry: "DE",
        },
        {
          "@type": "PostalAddress",
          streetAddress: "Neidenburger Straße 12",
          postalCode: "28207",
          addressLocality: "Bremen",
          addressCountry: "DE",
        },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+49 40 85372226",
          email: "hamburg@schultz-partners.de",
          contactType: "customer service",
          areaServed: "DE",
          availableLanguage: "German",
        },
        {
          "@type": "ContactPoint",
          telephone: "+49 421 2443039",
          email: "bremen@schultz-partners.de",
          contactType: "customer service",
          areaServed: "DE",
          availableLanguage: "German",
        },
      ],
      foundingLocation: {
        "@type": "Place",
        name: "Hamburg, Germany",
      },
      founder: [
        {
          "@type": "Person",
          name: "Jörg Schultz",
        },
        {
          "@type": "Person",
          name: "Sabine Schultz",
        },
      ],
      knowsAbout: [
        "Personalberatung",
        "Unternehmensberatung",
        "Executive Search",
        "Headhunting",
        "Restrukturierungsberatung",
        "Strategieberatung",
        "Post Merger Integration",
        "Change Management",
        "HR Management",
        "Interim Management",
        "Karriereberatung",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.schultz-partners.de/#website",
      url: "https://www.schultz-partners.de/",
      name: "Schultz & Partner",
      publisher: {
        "@id": "https://www.schultz-partners.de/#organization",
      },
      inLanguage: "de-DE",
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://www.schultz-partners.de/#hamburg-office",
      name: "Schultz & Partner – Büro Hamburg",
      url: "https://www.schultz-partners.de/",
      parentOrganization: {
        "@id": "https://www.schultz-partners.de/#organization",
      },
      telephone: "+49 40 85372226",
      email: "hamburg@schultz-partners.de",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Neuer Wall 50",
        postalCode: "20354",
        addressLocality: "Hamburg",
        addressCountry: "DE",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://www.schultz-partners.de/#bremen-office",
      name: "Schultz & Partner – Büro Bremen",
      url: "https://www.schultz-partners.de/",
      parentOrganization: {
        "@id": "https://www.schultz-partners.de/#organization",
      },
      telephone: "+49 421 2443039",
      email: "bremen@schultz-partners.de",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Neidenburger Straße 12",
        postalCode: "28207",
        addressLocality: "Bremen",
        addressCountry: "DE",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="bg-white font-sans text-brand-slate antialiased selection:bg-brand-gold selection:text-white">
        <DraftPreviewBanner />
        {children}
        <ContactQuickActions />
        <ProvenExpertWidget />
        <Script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="666712ba-b4f9-4a1f-a440-875bb3ce10dd"
          data-blockingmode="auto"
          type="text/javascript"
          strategy="beforeInteractive"
        />
        <Script id="google-analytics-init" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-CCD0Y5GWMQ');
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-CCD0Y5GWMQ"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}

