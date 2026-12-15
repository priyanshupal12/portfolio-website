import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain site to /out that any host can serve
// (Vercel, Netlify, GitHub Pages). Cache Components and Partial Prefetching are not
// supported with static export, so they stay off.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
