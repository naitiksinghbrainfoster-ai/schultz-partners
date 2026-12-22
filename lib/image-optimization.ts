const optimizedRemoteHosts = new Set([
  "www.schultz-partners.de",
  "jysk.de",
  "lh3.googleusercontent.com",
]);

export function shouldOptimizeImage(src: string) {
  if (src.startsWith("//")) return false;
  if (src.startsWith("/")) return true;

  try {
    const url = new URL(src);
    if (url.protocol !== "https:") return false;

    const hostname = url.hostname;
    const supabaseHostname = process.env.NEXT_PUBLIC_SUPABASE_URL
      ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
      : null;

    return optimizedRemoteHosts.has(hostname) || hostname === supabaseHostname;
  } catch {
    return false;
  }
}
