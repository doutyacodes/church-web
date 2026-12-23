import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  cacheComponents: true,
  // Addresses of the earlier matrimony section.
  async redirects() {
    return [
      { source: "/coupled/admin", destination: "/admin/login", permanent: false },
      { source: "/coupled/:path*", destination: "/matrimony", permanent: false },
      { source: "/login", destination: "/matrimony/login", permanent: false },
      { source: "/register", destination: "/matrimony/register", permanent: false },
    ];
  },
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
