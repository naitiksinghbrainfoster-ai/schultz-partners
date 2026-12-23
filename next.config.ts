import type { NextConfig } from "next";
import mediaAssets from "./lib/media-assets.generated.json";

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : null;

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: {
    proxyClientMaxBodySize: "11mb",
    serverActions: {
      bodySizeLimit: "11mb",
    },
  },
  trailingSlash: true,
  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 300,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.schultz-partners.de",
        pathname: "/fileadmin/**",
      },
      {
        protocol: "https",
        hostname: "jysk.de",
        pathname: "/themes/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      ...(supabaseHost
        ? [
            {
              protocol: "https" as const,
              hostname: supabaseHost,
              pathname: "/storage/v1/object/public/**",
            },
          ]
        : []),
    ],
  },
  async redirects() {
    return mediaAssets.flatMap(({ path, legacyPaths = [] }) =>
      legacyPaths.map((legacyPath) => ({
        source: `/${legacyPath
          .split("/")
          .map(encodeURIComponent)
          .join("/")
          .replace(/\(/g, "\\(")
          .replace(/\)/g, "\\)")}`,
        destination: `/${path}`,
        permanent: true,
      })),
    );
  },
  async rewrites() {
    return [
      {
        source: "/en/",
        destination: "/",
      },
      {
        source: "/en/:path*/",
        destination: "/:path*/",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/img/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/video/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
