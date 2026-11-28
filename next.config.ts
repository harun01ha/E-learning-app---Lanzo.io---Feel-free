import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";
import { withSentryConfig } from "@sentry/nextjs/config";

// Security headers applied to every route. The Content-Security-Policy only
// sets the rules that can't break scripts or payments: no other site may
// show Lanzo inside a frame, no plugins, no <base> tricks, and forms post
// to Lanzo only. Script and connection rules come later, once every outside
// service is listed.
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // A Lanzo-styled page for addresses that match nothing (app/global-not-found.tsx).
  experimental: { globalNotFound: true },
  // Lesson files are read at runtime by the CMS import endpoint (a Payload
  // endpoint, served by the catch-all CMS API route).
  outputFileTracingIncludes: {
    "/api/\\[\\.\\.\\.slug\\]": ["./content/**/*"],
    // The public route guides and /llms.txt are built from the lesson files
    // (text only, no images), in case a page is rebuilt after deploy.
    "/{guides,about,answers,sitemap.xml,llms.txt,llms-full.txt}{,/**}": [
      "./content/answers/**/*",
      "./content/routes/**/*",
      "./content/shared/**/*",
      "./content/lessons/**/*",
    ],
  },
  // Smaller server functions start faster. Without these, every page's
  // function carried ~90 MB on Vercel: lesson images, docs, the iPhone
  // project and image tools for other systems (Vercel runs on glibc x64).
  // The learner screens never read lesson files: they come from the database.
  outputFileTracingExcludes: {
    "/**": [
      "./node_modules/@img/sharp-libvips-linuxmusl-x64/**/*",
      "./node_modules/@img/sharp-linuxmusl-x64/**/*",
      "./node_modules/@img/sharp-wasm32/**/*",
      "./media/**/*",
      "./docs/**/*",
      "./ios/**/*",
      "./android/**/*",
      "./tools/**/*",
      "./*.tsbuildinfo",
      "./package-lock.json",
    ],
    "/learn{,/**}": ["./content/**/*", "./src/**/*"],
    "/": ["./content/**/*", "./src/**/*"],
    "/api/{account,auth,billing,checkout,download,health,preorder,progress,sign-out,start}{,/**}":
      ["./content/**/*", "./src/**/*"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // The offline helper must always be fresh, or fixes never arrive.
        source: "/sw.js",
        headers: [
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Content-Security-Policy",
            value: "default-src 'self'; script-src 'self'",
          },
        ],
      },
    ];
  },
};

// Sentry uploads source maps at build time so error reports point at real
// lines of code. Without SENTRY_AUTH_TOKEN (local builds, CI) it skips that.
export default withSentryConfig(withPayload(nextConfig), {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: !process.env.CI,
  widenClientFileUpload: true,
  // Smaller browser download: no Sentry debug logging and no performance
  // tracing code (error reports still work). See docs/decisions.md.
  bundleSizeOptimizations: {
    excludeDebugStatements: true,
    excludeTracing: true,
  },
});
