import type { MetadataRoute } from "next";
import { artykuly } from "@/artykuly";
import { podstronyMiast } from "@/lib/podstronyMiast";
import { podstrony } from "@/podstrony";

// Tylko istniejące strony; podstrony dopisywać razem z ich dodaniem.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://pogotowiesanitarne.pl/" },
    ...podstronyMiast.map((m) => ({ url: `https://pogotowiesanitarne.pl/${m.slug}` })),
    ...podstrony.map((p) => ({ url: `https://pogotowiesanitarne.pl/${p.slug}` })),
    { url: "https://pogotowiesanitarne.pl/o-nas" },
    { url: "https://pogotowiesanitarne.pl/kontakt" },
    { url: "https://pogotowiesanitarne.pl/blog" },
    { url: "https://pogotowiesanitarne.pl/polityka-prywatnosci" },
    ...artykuly.map((a) => ({ url: `https://pogotowiesanitarne.pl/blog/${a.slug}`, lastModified: a.data })),
  ];
}
