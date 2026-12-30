import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import PageInteractions from "@/app/page-interactions";
import DynamicPageRenderer from "@/components/DynamicPageRenderer";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import {
  isSafeDynamicPageId,
  validateDynamicPageSections,
  type DynamicPageSections,
} from "@/lib/dynamic-pages";
import { PAGE_PREVIEW_COOKIE } from "@/lib/page-preview";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type DynamicPageRow = {
  page_id: string;
  page_path: string;
  title: string;
  is_published: boolean;
  published_sections: unknown;
};

async function getDynamicPage(path: string) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("dynamic_pages")
    .select(
      "page_id, page_path, title, is_published, published_sections",
    )
    .eq("page_path", path)
    .maybeSingle();

  if (error) {
    if (error.code === "42P01" || error.code === "PGRST205") return null;
    throw new Error(`Could not load dynamic page: ${error.message}`);
  }

  return data as DynamicPageRow | null;
}

async function getVisiblePage(path: string) {
  const page = await getDynamicPage(path);
  if (!page) return null;

  const previewId = (await cookies()).get(PAGE_PREVIEW_COOKIE)?.value;
  const isPreview =
    isSafeDynamicPageId(previewId ?? "") && previewId === page.page_id;
  if (!page.is_published && !isPreview) return null;

  let sections = page.published_sections;
  if (isPreview) {
    const supabase = await createSupabaseServerClient();
    const { data: draft, error } = await supabase
      .from("dynamic_page_drafts")
      .select("sections")
      .eq("page_id", page.page_id)
      .maybeSingle();
    if (error) {
      throw new Error(`Could not load dynamic page preview: ${error.message}`);
    }
    if (draft) {
      sections = draft.sections;
    } else if (!page.is_published) {
      return null;
    }
  }
  if (!validateDynamicPageSections(sections)) {
    throw new Error(`Dynamic page content is invalid for ${page.page_path}.`);
  }

  return { page, sections: sections as DynamicPageSections };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ dynamicPagePath: string[] }>;
}): Promise<Metadata> {
  const { dynamicPagePath } = await params;
  const result = await getVisiblePage(`/${dynamicPagePath.join("/")}`);
  if (!result) return {};
  const description =
    result.sections.hero.subtitle || result.sections.introduction.title;

  return {
    title: result.page.title,
    ...(description ? { description } : {}),
  };
}

export default async function DynamicWebsitePage({
  params,
}: {
  params: Promise<{ dynamicPagePath: string[] }>;
}) {
  const { dynamicPagePath } = await params;
  const result = await getVisiblePage(`/${dynamicPagePath.join("/")}`);
  if (!result) notFound();

  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <DynamicPageRenderer
          sections={result.sections}
          title={result.page.title}
        />
        <Footer />
      </div>
    </PageInteractions>
  );
}
