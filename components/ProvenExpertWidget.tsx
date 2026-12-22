"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type ProvenExpertOptions = {
  widgetId: string;
  language: string;
  usePageLanguage: boolean;
  bannerColor: string;
  textColor: string;
  showReviews: boolean;
  hideDate: boolean;
  hideName: boolean;
  hideOnMobile: boolean;
  bottom: string;
  stickyToSide: "right";
  googleStars: boolean;
  zIndex: string;
  displayReviewerLastName: boolean;
};

declare global {
  interface Window {
    provenExpert?: {
      proSeal: (options: ProvenExpertOptions) => void;
    };
  }
}

export default function ProvenExpertWidget() {
  const pathname = usePathname();
  const [resolvedPathname, setResolvedPathname] = useState<string | null>(null);

  useEffect(() => {
    setResolvedPathname(pathname);
  }, [pathname]);

  const isAdminPath = (path: string | null) =>
    path === "/admin" || path?.startsWith("/admin/") === true;

  if (
    resolvedPathname === null ||
    isAdminPath(pathname) ||
    isAdminPath(resolvedPathname)
  ) {
    return null;
  }

  return (
    <>
      <noscript>
        <a
          href="https://www.provenexpert.com/schultz-partner/?utm_source=seals&utm_campaign=proseal&utm_medium=profile&utm_content=e4513ef8-32ca-40b9-a9b7-497a39a5ad8b"
          target="_blank"
          rel="noopener noreferrer"
          title="Customer reviews & experiences for Schultz & Partner"
          className="pe-pro-seal-more-infos"
        >
          More info
        </a>
      </noscript>
      <Script
        id="proSeal"
        src="https://s.provenexpert.net/seals/proseal-v2.js"
        strategy="afterInteractive"
        onLoad={() => {
          if (!window.provenExpert) {
            console.error("ProvenExpert loaded without its widget API.");
            return;
          }

          window.provenExpert.proSeal({
            widgetId: "e4513ef8-32ca-40b9-a9b7-497a39a5ad8b",
            language: "de-DE",
            usePageLanguage: false,
            bannerColor: "#097E92",
            textColor: "#FFFFFF",
            showReviews: true,
            hideDate: true,
            hideName: false,
            hideOnMobile: false,
            bottom: "30px",
            stickyToSide: "right",
            googleStars: true,
            zIndex: "9999",
            displayReviewerLastName: false,
          });
        }}
        onError={(error) => {
          console.error("Failed to load the ProvenExpert widget script.", error);
        }}
      />
    </>
  );
}
