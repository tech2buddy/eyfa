import type { NextConfig } from "next";


/**
 * Security headers on every page. Scripts and styles may only come from this site (plus Cloudflare Turnstile);
 * the site cannot be framed by other sites; browsers must use HTTPS. Next.js needs inline scripts for its
 * static pages, so 'unsafe-inline' stays for scripts; external scripts are still blocked.
 * HSTS deliberately leaves out subdomains: the Afrihost mail subdomains are not ours to control.
 */
const isProd = process.env.NODE_ENV === "production";
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"} https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  // Supabase: the hosted email images shown in the admin email preview.
  "img-src 'self' data: blob: https://*.supabase.co",
  "font-src 'self' data:",
  "connect-src 'self' https://challenges.cloudflare.com",
  "frame-src 'self' https://challenges.cloudflare.com",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(isProd ? ["upgrade-insecure-requests"] : []),
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(isProd ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] : []),
];

const nextConfig: NextConfig = {
  // One 404 page for addresses that match nothing (the site has two root layouts). See app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  // Don't advertise the framework.
  poweredByHeader: false,

  // cacheComponents (and partialPrefetching, which needs it) stay OFF: the Cloudflare adapter does not support
  // them yet, and with them on, pages hang in Cloudflare's runtime. Re-test with `npm run cf:preview` before enabling.

  // Demo mode on Vercel reads the fictional sample in demo-data/ at runtime, so ship it with the server functions.
  // (Vercel only: the Cloudflare build stays small.)
  ...(process.env.VERCEL ? { outputFileTracingIncludes: { "/**": ["./demo-data/**/*"] } } : {}),

  // Photos never change under the same name (new photo = new file), so browsers can keep them for a year.
  // Logos may be replaced, so they are kept for a day and then re-checked. (On Cloudflare: public/_headers.)
  // "Programmes" became "Call for Applications" (client review, December 2026). Keep old links working.
  async redirects() {
    return [{ source: "/programmes", destination: "/calls", permanent: true }];
  },

  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      { source: "/photos/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/brand/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },

  turbopack: {
    // Pin the project root (a stray package-lock.json higher up confuses root detection).
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
