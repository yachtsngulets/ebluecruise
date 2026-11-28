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
