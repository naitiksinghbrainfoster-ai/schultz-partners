import { cookies } from "next/headers";
import {
  ADMIN_LANGUAGE_COOKIE,
  type AdminLanguage,
} from "./admin-language";

export async function getAdminLanguage(): Promise<AdminLanguage> {
  const value = (await cookies()).get(ADMIN_LANGUAGE_COOKIE)?.value;
  return value === "en" ? "en" : "de";
}
