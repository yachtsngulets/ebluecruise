import type { NextConfig } from "next";

// The cabin charter operator raises its prices for bookings from 1 January 2027 (Istanbul time).
// Every build on or after that day uses the new list, see src/lib/cabin-cruises.ts.
const cabinPriceList = Date.now() >= Date.parse("2027-01-01T00:00:00+03:00") ? "2027" : "2026";

const nextConfig: NextConfig = {
  /* config options here */
  env: { CABIN_PRICE_LIST: process.env.CABIN_PRICE_LIST ?? cabinPriceList },
  cacheComponents: true,
  images: {
    // Vercel bills every image transformation that misses its cache. These settings keep that count low:
    // - Yacht photos almost never change at the same URL, so keep each optimized copy for 31 days
    //   instead of the 4 hour default (each expiry meant a fresh, billed transformation).
    minimumCacheTTL: 2678400,
    // Fewer widths means fewer distinct copies per photo. 1920 still covers full-screen heroes on
    // large and retina screens; 750/2048/3840 were near-duplicates of their neighbours.
    deviceSizes: [640, 828, 1080, 1200, 1920],
    // Small widths for thumbnails (80px lightbox strip) and the 72-160px broker photos.
    imageSizes: [96, 256, 384],
    // One format and one quality, so each width is only ever made once (AVIF would double the count).
    formats: ["image/webp"],
    qualities: [75],
    remotePatterns: [
      { protocol: "https", hostname: "miryaguletcharter.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "yachtsngulets.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "foto.goldenyachting.com" },
      { protocol: "https", hostname: "www.goldenyachting.com", pathname: "/img/**" },
      { protocol: "https", hostname: "api.4uyachting.com", pathname: "/images/**" },
      { protocol: "https", hostname: "akasiayachting.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "static.wixstatic.com", pathname: "/media/**" },
      { protocol: "https", hostname: "otiumyachts.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "maviyolculuk.org", pathname: "/uploads/images/yacht-images/**" },
      { protocol: "https", hostname: "tanwayyachting.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "lalibertayachting.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "sandayachting.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "imagedelivery.net", pathname: "/ShLE0SC3l2BDQec9WC5Yxg/**" },
    ],
  },
  partialPrefetching: true,
  // English, the charter portal and each pilot language (de/it/es) have their own root layout, so unmatched URLs
  // need one shared 404 document: app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  async headers() {
    // Keep the temporary *.vercel.app address out of Google; only ebluecruise.com should be indexed.
    return [
      // The charter portal is private: never index it or follow its links.
      { source: "/portal/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/portal", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // Office pages (enquiry statistics) must never be indexed (Barış, 2026-12-28).
      { source: "/ofis/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
      // The magazine PDF stays out of the index so it never competes with its HTML page (/magazine); links inside it are still followed.
      { source: "/magazine/:file(.+\\.pdf)", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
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
      // Almila trawler removed at Barış's request (2026-12-17); old links go to the homepage.
      { source: "/all-boats/almila", destination: "/", statusCode: 301 },
      { source: "/blog/first-blue-cruise-turkey-how-to-pick-a-route", destination: "/blog/how-to-choose-a-7-night-gulet-route-turkey", statusCode: 301 },
      // Birthday page slug changed so it holds no money keyword (Barış, 2026-12-19).
      { source: "/birthday-gulet-charter", destination: "/birthday-boat-trips", statusCode: 301 },
      // Parent addresses that have no list page of their own go to the page that holds the list.
      { source: "/reviews", destination: "/testimonials", statusCode: 301 },
      { source: "/de/yachten", destination: "/de", statusCode: 301 },
      { source: "/it/barche", destination: "/it", statusCode: 301 },
      { source: "/es/barcos", destination: "/es", statusCode: 301 },
      { source: "/last-minute-deals", destination: "/all-boats", statusCode: 301 },
      { source: "/last-minute-deals/:path*", destination: "/all-boats", statusCode: 301 },
      // Marmaris-based cabin cruises do not run in 2027 (operator notice, 2026-12-11).
      // Each old route goes to its closest Bodrum equivalent: week to week, first half to first half.
      { source: "/cabin-charter/marmaris-fethiye-6-nights", destination: "/cabin-charter/bodrum-gokova-6-nights", statusCode: 301 },
      { source: "/cabin-charter/marmaris-fethiye-3-nights", destination: "/cabin-charter/bodrum-karacasogut-3-nights", statusCode: 301 },
      { source: "/cabin-charter/fethiye-marmaris-3-nights", destination: "/cabin-charter/karacasogut-bodrum-3-nights", statusCode: 301 },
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
