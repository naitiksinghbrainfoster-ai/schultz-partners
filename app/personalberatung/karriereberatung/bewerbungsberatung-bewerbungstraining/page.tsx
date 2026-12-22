import type { Metadata } from "next";
import { withHreflang } from "@/lib/hreflang";
import CareerServiceDetail from "../CareerServiceDetail";
import { getPageSeoMetadata } from "@/lib/seo-settings";

const pagePath =
  "/personalberatung/karriereberatung/bewerbungsberatung-bewerbungstraining";
const fallbackMetadata: Metadata = withHreflang(
  pagePath,
  {
    title: "Bewerbungsberatung & Bewerbungscoaching | Schultz & Partner",
    description:
      "Schärfen Sie Ihr berufliches Profil und bereiten Sie Ihre Bewerbungsunterlagen und Selbstpräsentation gezielt auf Ihren nächsten Karriereschritt vor.",
  },
);

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata(pagePath, fallbackMetadata);
}

export default function BewerbungsberatungPage() {
  return <CareerServiceDetail serviceKey="application" />;
}
