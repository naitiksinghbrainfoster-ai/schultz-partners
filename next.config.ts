import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: {
    serverActions: {
      bodySizeLimit: "6mb",
    },
  },
  trailingSlash: true,
  images: {
    unoptimized: true,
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
};

export default nextConfig;
