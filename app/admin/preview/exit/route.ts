import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { PAGE_PREVIEW_COOKIE } from "@/lib/page-preview";

export async function GET() {
  const preview = await draftMode();
  preview.disable();
  const cookieStore = await cookies();
  cookieStore.delete(PAGE_PREVIEW_COOKIE);
  redirect("/admin/pages");
}
