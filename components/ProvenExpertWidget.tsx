"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const BADGE_SCRIPT_URL =
  "https://www.provenexpert.com/badge/topservice.js?id=2ZmomSUpmVUBkVGZhlmohAKpjLQZkS3A&w=180&key=fxmwwjmk&l=de-de";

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
      <a
        id="pe_badge_fxmwwjmk"
        aria-label="ProvenExpert Bewertungen für Schultz & Partner"
        style={{
          zIndex: 9999,
          position: "fixed",
          float: "left",
          lineHeight: 0,
          right: 0,
          top: 100,
        }}
        target="_blank"
        rel="noopener noreferrer"
      />
      <Script
        id="provenexpert-badge-fxmwwjmk"
        src={BADGE_SCRIPT_URL}
        strategy="afterInteractive"
      />
    </>
  );
}
