import { createClient } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { allWebsitePageItems } from "@/lib/admin-pages";
import { PAGE_PREVIEW_COOKIE, PAGE_PREVIEW_HEADER } from "@/lib/page-preview";

type SitePageUrl = {
  source_path: string;
  current_path: string;
  previous_paths: string[];
};

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

function withTrailingSlash(path: string) {
  return path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;
}

export async function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.delete(PAGE_PREVIEW_HEADER);

  const pathname = normalizePath(request.nextUrl.pathname);
  const previewPageId = request.cookies.get(PAGE_PREVIEW_COOKIE)?.value;
  const previewPage = allWebsitePageItems.find(
    (page) => page.id === previewPageId,
  );
  const nextResponse = () =>
    NextResponse.next({ request: { headers: requestHeaders } });

  if (previewPage && normalizePath(previewPage.path) === pathname) {
    requestHeaders.set(PAGE_PREVIEW_HEADER, "true");
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) {
    return nextResponse();
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
  });
  const { data, error } = await supabase
    .from("site_page_urls")
    .select("source_path, current_path, previous_paths");

  if (error) {
    console.error(`Could not load website URL mappings: ${error.message}`);
    return nextResponse();
  }

  const routes = (data ?? []) as SitePageUrl[];
  const previewRoute = previewPage
    ? routes.find(
        (route) =>
          normalizePath(route.source_path) ===
          normalizePath(previewPage.path),
      )
    : undefined;
  if (
    previewRoute &&
    normalizePath(previewRoute.current_path) === pathname
  ) {
    requestHeaders.set(PAGE_PREVIEW_HEADER, "true");
  }
  const currentRoute = routes.find(
    (route) => normalizePath(route.current_path) === pathname,
  );

  if (
    currentRoute &&
    normalizePath(currentRoute.source_path) !==
      normalizePath(currentRoute.current_path)
  ) {
    const destination = request.nextUrl.clone();
    destination.pathname = withTrailingSlash(currentRoute.source_path);
    return NextResponse.rewrite(destination, {
      request: { headers: requestHeaders },
    });
  }

  const previousRoute = routes.find(
    (route) =>
      normalizePath(route.source_path) === pathname ||
      (route.previous_paths ?? []).some(
        (previousPath) => normalizePath(previousPath) === pathname,
      ),
  );

  if (
    previousRoute &&
    normalizePath(previousRoute.current_path) !== pathname
  ) {
    const destination = request.nextUrl.clone();
    destination.pathname = withTrailingSlash(previousRoute.current_path);
    return NextResponse.redirect(destination, 308);
  }

  return nextResponse();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)"],
};
