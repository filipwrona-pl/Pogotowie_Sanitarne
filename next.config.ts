import type { NextConfig } from "next";
import { pomiar } from "./src/lib/pomiar";

// Na produkcji zdjęcia są zmniejszane przy budowaniu (scripts/warianty-zdjec.mjs).
const gotoweZdjecia = process.env.NODE_ENV === "production";

// Tylko własne pliki i włączone narzędzia statystyk (src/lib/pomiar.ts). Next.js wstawia skrypty
// i style w treść strony, stąd 'unsafe-inline'. Każdy inny zewnętrzny skrypt trzeba tu dopisać.
const dev = process.env.NODE_ENV === "development";
const google = pomiar.google ? " https://www.googletagmanager.com https://*.google-analytics.com" : "";
const csp = [
  "default-src 'self'",
  [
    "script-src 'self' 'unsafe-inline'",
    dev && "'unsafe-eval'",
    pomiar.google && "https://www.googletagmanager.com",
    pomiar.cloudflare && "https://static.cloudflareinsights.com",
  ]
    .filter(Boolean)
    .join(" "),
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${google}`,
  "font-src 'self' data:",
  `connect-src 'self'${google}${google && " https://*.analytics.google.com"}${pomiar.cloudflare && " https://cloudflareinsights.com"}${dev ? " ws:" : ""}`,
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value: csp,
          },
        ],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [85],
    ...(gotoweZdjecia
      ? { loader: "custom" as const, loaderFile: "./src/lib/adresZdjecia.ts" }
      : {}),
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
