import type { NextConfig } from "next";

// A static site: `npm run build` writes plain files to out/, which any host
// (Vercel, Netlify, GitHub Pages) can serve.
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
