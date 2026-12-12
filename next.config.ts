import type { NextConfig } from "next";

// Set only for GitHub Pages builds, e.g. "/Genesis-MUJ"
const basePath = process.env.NEXT_PUBLIC_BASE_PATH;

const nextConfig: NextConfig = {
  ...(basePath ? { output: "export" as const, basePath } : {}),
  images: {
    // GitHub Pages has no image optimization server
    unoptimized: Boolean(basePath),
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.prismic.io",
      },
      {
        protocol: "https",
        hostname: "**.prismic.io",
      },
      {
        protocol: "https",
        hostname: "prismic-io.s3.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "pub-2b91df05320148438318902a8dc7795b.r2.dev",
      },
      {
        protocol: "https",
        hostname: "*.r2.dev",
      },
    ],
  },
};

export default nextConfig;
