import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
  reactStrictMode: true,
  typescript: { ignoreBuildErrors: false },
  // production builds can use a separate dir so they never contend with a running dev server
  distDir: process.env.NEXT_DIST_DIR || ".next",
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
