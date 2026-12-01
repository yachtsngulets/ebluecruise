import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "miryaguletcharter.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "yachtsngulets.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "foto.goldenyachting.com" },
      { protocol: "https", hostname: "www.goldenyachting.com", pathname: "/img/**" },
      { protocol: "https", hostname: "api.4uyachting.com", pathname: "/images/**" },
      { protocol: "https", hostname: "akasiayachting.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "static.wixstatic.com", pathname: "/media/**" },
      { protocol: "https", hostname: "otiumyachts.com", pathname: "/wp-content/uploads/**" },
    ],
  },
  partialPrefetching: true,
  async redirects() {
    return [
      // Page removed at Barış's request; send old links and search results to the boat list.
      { source: "/last-minute-deals", destination: "/all-boats", statusCode: 301 },
      { source: "/last-minute-deals/:path*", destination: "/all-boats", statusCode: 301 },
    ];
  },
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
