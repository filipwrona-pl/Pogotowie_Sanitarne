import type { MetadataRoute } from "next";
import { ADRES } from "@/lib/daneStrukturalne";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${ADRES}/sitemap.xml`,
  };
}
