import type { Metadata } from "next";
import { Naglowek } from "@/components/Naglowek";
import { Pojawianie } from "@/components/Pojawianie";
import { Polityka } from "@/components/Polityka";
import { Stopka } from "@/components/Stopka";
import { ADRES } from "@/lib/daneStrukturalne";
import { statystyki } from "@/lib/pomiar";
import { aktualizacja } from "@/lib/polityka";

const tytul = "Polityka prywatności | Pogotowie Sanitarne";
const opis = `Jakie dane zbiera Pogotowie Sanitarne z Gliwic, po co, jak długo je trzyma i jak je usunąć. ${
  statystyki ? "Zasady cookies i zgody na statystyki." : "Strona nie używa plików cookies."
}`;
const url = `${ADRES}/polityka-prywatnosci`;

export const metadata: Metadata = {
  title: tytul,
  description: opis,
  alternates: { canonical: "/polityka-prywatnosci" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "Pogotowie Sanitarne",
    url: "/polityka-prywatnosci",
    title: tytul,
    description: opis,
    images: "/opengraph-image.jpg",
  },
};

const daneStrukturalne = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${url}#strona`,
      url,
      name: "Polityka prywatności",
      description: opis,
      inLanguage: "pl-PL",
      dateModified: aktualizacja.data,
      isPartOf: { "@id": `${ADRES}/#strona` },
      publisher: { "@id": `${ADRES}/#firma` },
      breadcrumb: { "@id": `${url}#okruszki` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#okruszki`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Strona główna", item: `${ADRES}/` },
        { "@type": "ListItem", position: 2, name: "Polityka prywatności", item: url },
      ],
    },
  ],
};

export default function StronaPolityki() {
  return (
    <>
      <Naglowek />
      <main id="tresc">
        <Polityka />
      </main>
      <Stopka />
      <Pojawianie />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(daneStrukturalne).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
