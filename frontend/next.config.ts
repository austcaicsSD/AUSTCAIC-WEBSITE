import type { NextConfig } from "next";

const SUPABASE_ORIGIN = "https://tqwdwdfxckgkkggwvzha.supabase.co";
// Resource video thumbnails. Only ever built from a parsed video id.
const YOUTUBE_IMAGE_ORIGIN = "https://i.ytimg.com";
const isDev = process.env.NODE_ENV === "development";

// Next injects inline bootstrap scripts and Tailwind emits inline styles, so
// 'unsafe-inline' stays until a nonce-based policy is worth the complexity.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${SUPABASE_ORIGIN} ${YOUTUBE_IMAGE_ORIGIN}`,
  "font-src 'self' data:",
  `connect-src 'self' ${SUPABASE_ORIGIN}${isDev ? " ws: http://localhost:*" : ""}`,
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  experimental: {
    // Every page is dynamic, so by default each click waits on the database
    // again. Reuse a page the visitor already opened for 30 seconds; server
    // actions that revalidate or set cookies clear this cache immediately.
    staleTimes: { dynamic: 30 },
    serverActions: {
      // Panel photos are capped at 5 MB; the default action limit is 1 MB and
      // would reject them before our own validation could report why.
      bodySizeLimit: "6mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tqwdwdfxckgkkggwvzha.supabase.co",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      // The Resources page used to live at /lab-free; keep old links,
      // bookmarks and search results working.
      { source: "/lab-free", destination: "/resources", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
