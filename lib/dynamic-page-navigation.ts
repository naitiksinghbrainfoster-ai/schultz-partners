import "server-only";

import {
  createSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

export type DynamicNavigationPlacement = "header" | "footer";

export type DynamicNavigationPage = {
  page_id: string;
  page_path: string;
  title: string;
  navigation_parent: string;
};

function isNavigationMigrationMissing(error: { code?: string }) {
  return (
    error.code === "42P01" ||
    error.code === "42703" ||
    error.code === "PGRST204" ||
    error.code === "PGRST205"
  );
}

export async function getPublishedDynamicNavigation(
  placement: DynamicNavigationPlacement,
): Promise<DynamicNavigationPage[]> {
  if (!isSupabaseConfigured()) return [];

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("dynamic_pages")
    .select("page_id, page_path, title, navigation_parent")
    .eq("is_published", true)
    .eq("navigation_placement", placement)
    .order("title", { ascending: true });

  if (error) {
    if (isNavigationMigrationMissing(error)) {
      console.error(
        "Dynamic navigation columns are unavailable. Apply the dynamic page navigation migration.",
      );
      return [];
    }
    throw new Error(`Could not load dynamic ${placement} navigation: ${error.message}`);
  }

  return data ?? [];
}
