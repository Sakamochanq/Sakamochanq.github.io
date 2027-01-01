import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Keep the dev server's output separate from GitHub Pages' published files.
  distDir: process.env.NODE_ENV === "development" ? ".next" : "docs",
  images: { unoptimized: true },
};

export default nextConfig;
