import AdminPageEditor from "@/app/admin/PageEditor";

export const dynamic = "force-dynamic";

export default async function WebsitePageEditorRoute({
  params,
}: {
  params: Promise<{ pageId: string }>;
}) {
  const { pageId } = await params;
  return <AdminPageEditor pageId={pageId} />;
}
