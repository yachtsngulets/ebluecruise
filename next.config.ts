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
  async headers() {
    // Keep the temporary *.vercel.app address out of Google; only ebluecruise.com should be indexed.
    return [
      // The charter portal is private: never index it or follow its links.
      { source: "/portal/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/portal", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      // Old homepage collection links now have their own pages.
      {
        source: "/all-boats",
        has: [{ type: "query", key: "collection", value: "(?<c>large-capacity|jacuzzi|2-master-cabins)" }],
        destination: "/collections/:c",
        permanent: true,
      },
      // Page removed at Barış's request; send old links and search results to the boat list.
      { source: "/all-boats/derya-deniz", destination: "/all-boats", statusCode: 301 },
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
