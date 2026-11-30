import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "wafflecastle.in",
          },
        ],
        destination: "https://www.wafflecastle.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
