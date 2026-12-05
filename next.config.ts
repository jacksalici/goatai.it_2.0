import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Maintenance mode: every other route goes to the root, except the page's assets
      // and Next internals.
      { source: "/:path((?!assets/|_next/).+)", destination: "/", permanent: false },
    ];
  },
  async rewrites() {
    return {
      // Maintenance mode: serve the static under-construction page at the root.
      beforeFiles: [{ source: "/", destination: "/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
