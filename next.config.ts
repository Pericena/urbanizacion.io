import type { NextConfig } from "next";

// DEPLOY_PAGES=1 genera un sitio estático para GitHub Pages (ver scripts/deploy.mjs).
const pages = process.env.DEPLOY_PAGES === "1";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  ...(pages && { output: "export" as const, basePath: process.env.NEXT_PUBLIC_BASE_PATH }),
  images: pages ? { loader: "custom", loaderFile: "./src/lib/image-loader.ts" } : { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
