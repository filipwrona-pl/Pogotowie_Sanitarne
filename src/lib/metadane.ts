import type { Metadata } from "next";
import { firma } from "./dane";

// Tytuł, opis, adres i podgląd do udostępniania. Ścieżka zaczyna się od „/”.
export function metadaneStrony(sciezka: string, tytul: string, opis: string): Metadata {
  return {
    title: tytul,
    description: opis,
    alternates: { canonical: sciezka },
    openGraph: {
      type: "website",
      locale: "pl_PL",
      siteName: firma.nazwa,
      url: sciezka,
      title: tytul,
      description: opis,
      images: "/opengraph-image.jpg",
    },
  };
}
