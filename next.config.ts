import type { NextConfig } from "next";
import { pomiar } from "./src/lib/pomiar";

// Na produkcji zdjęcia są zmniejszane przy budowaniu (scripts/warianty-zdjec.mjs).
const gotoweZdjecia = process.env.NODE_ENV === "production";

// Tylko własne pliki i włączone narzędzia statystyk (src/lib/pomiar.ts). Każdy inny zewnętrzny skrypt
// trzeba tu dopisać. Na Cloudflare 'unsafe-inline' przy skryptach zastępują skróty skryptów danej strony
// (cloudflare/naglowki.mjs).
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
  "frame-ancestors 'none'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: { globalNotFound: true },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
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
    qualities: [70, 85, 95],
    // Gęste szerokości, żeby przeglądarka nie musiała brać pliku dużo większego niż miejsce na zdjęcie.
    imageSizes: [64, 128, 192, 256, 320, 384, 480],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2560],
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
