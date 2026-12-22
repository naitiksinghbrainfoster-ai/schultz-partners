import type { Metadata } from "next";
import { withHreflang } from "@/lib/hreflang";
import CareerServiceDetail from "../CareerServiceDetail";
import { getPageSeoMetadata } from "@/lib/seo-settings";

const pagePath =
  "/personalberatung/karriereberatung/interview-training-vorstellungsgespraech";
const fallbackMetadata: Metadata = withHreflang(
  pagePath,
  {
    title: "Interview Training & Vorstellungsgespräch-Coaching | Schultz & Partner",
    description:
      "Bereiten Sie sich mit realistischen Gesprächssimulationen, Feedback und einem überzeugenden Pitch auf Ihr nächstes Vorstellungsgespräch vor.",
  },
);

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata(pagePath, fallbackMetadata);
}

export default function InterviewTrainingPage() {
  return <CareerServiceDetail serviceKey="interview" />;
}
