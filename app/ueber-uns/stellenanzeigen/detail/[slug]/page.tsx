import type { Metadata } from "next";
import JobDetailsPage, {
  generateMetadata as generateJobDetailsMetadata,
} from "../../[slug]/page";

type JobDetailsAliasPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata(
  props: JobDetailsAliasPageProps,
): Promise<Metadata> {
  return generateJobDetailsMetadata(props);
}

export default async function JobDetailsAliasPage(
  props: JobDetailsAliasPageProps,
) {
  return JobDetailsPage(props);
}
