import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // standalone: `next build` emits .next/standalone (server.js + only the
  // traced node_modules) so the Docker image stays small. See Dockerfile.
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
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
