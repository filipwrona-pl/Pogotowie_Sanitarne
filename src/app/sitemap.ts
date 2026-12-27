import type { MetadataRoute } from "next";
import { artykuly } from "@/artykuly";
import { ADRES } from "@/lib/daneStrukturalne";
import { podstronyMiast } from "@/lib/podstronyMiast";
import { podstrony } from "@/podstrony";

// Tylko istniejące strony; podstrony dopisywać razem z ich dodaniem.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${ADRES}/` },
    ...podstronyMiast.map((m) => ({ url: `${ADRES}/${m.slug}` })),
    ...podstrony.map((p) => ({ url: `${ADRES}/${p.slug}` })),
    { url: `${ADRES}/o-nas` },
    { url: `${ADRES}/kontakt` },
    { url: `${ADRES}/blog` },
    { url: `${ADRES}/polityka-prywatnosci` },
    ...artykuly.map((a) => ({ url: `${ADRES}/blog/${a.slug}`, lastModified: a.data })),
  ];
}
