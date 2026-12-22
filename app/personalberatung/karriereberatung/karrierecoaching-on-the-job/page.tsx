import type { Metadata } from "next";
import { withHreflang } from "@/lib/hreflang";
import CareerServiceDetail from "../CareerServiceDetail";
import { getPageSeoMetadata } from "@/lib/seo-settings";

const pagePath = "/personalberatung/karriereberatung/karrierecoaching-on-the-job";
const fallbackMetadata: Metadata = withHreflang(
  pagePath,
  {
    title: "Karrierecoaching on the Job | Schultz & Partner",
    description:
      "Vertrauliches Karrierecoaching für mehr Klarheit in der Führungsrolle, souveräne Kommunikation und konkrete nächste Schritte im Berufsalltag.",
  },
);

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata(pagePath, fallbackMetadata);
}

export default function KarrierecoachingOnTheJobPage() {
  return <CareerServiceDetail serviceKey="coaching" />;
}
