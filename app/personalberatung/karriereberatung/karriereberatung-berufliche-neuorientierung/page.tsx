import type { Metadata } from "next";
import { withHreflang } from "@/lib/hreflang";
import CareerServiceDetail from "../CareerServiceDetail";
import { getPageSeoMetadata } from "@/lib/seo-settings";

const pagePath =
  "/personalberatung/karriereberatung/karriereberatung-berufliche-neuorientierung";
const fallbackMetadata: Metadata = withHreflang(
  pagePath,
  {
    title: "Karriereberatung – Berufliche Neuorientierung | Schultz & Partner",
    description:
      "Finden Sie Klarheit über Ihre Stärken, Motive und beruflichen Möglichkeiten – mit individueller Beratung zur Neuorientierung.",
  },
);

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata(pagePath, fallbackMetadata);
}

export default function KarriereberatungBeruflicheNeuorientierungPage() {
  return <CareerServiceDetail serviceKey="orientation" />;
}
