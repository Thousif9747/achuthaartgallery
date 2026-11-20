import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export — deployable on Netlify / Vercel / Cloudflare Pages / GitHub Pages.
  // `next build` writes the complete site to ./out
  output: "export",
  // Required for static export: next/image is served as plain <img>, no image server.
  // Optimize images by hand with `npm run optimize-images` before uploading.
  images: { unoptimized: true },
};

export default nextConfig;
