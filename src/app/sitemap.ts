import type { MetadataRoute } from "next";

// Tylko istniejące strony; podstrony dopisywać razem z ich dodaniem.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://pogotowiesanitarne.pl/" }];
}
