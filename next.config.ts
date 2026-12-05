import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Every path but the root goes to the maintenance page, except its assets, the
      // favicons and Next internals.
      {
        source: "/:path((?!assets/|_next/|icon\\.svg$|apple-icon\\.png$).+)",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
