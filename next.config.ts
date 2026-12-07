import type { NextConfig } from "next";

/**
 * GitHub Pages serves a project site from /<repository-name>. The deploy
 * workflow passes that path in; it is empty for local development, for a
 * <username>.github.io repository and for a custom domain.
 */
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Plain HTML, CSS and JavaScript in ./out, which is all GitHub Pages can host.
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Image optimisation needs a server.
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
