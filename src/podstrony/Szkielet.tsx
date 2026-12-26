import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Kontakt } from "@/components/Kontakt";
import { Naglowek } from "@/components/Naglowek";
import { PasekMobilny } from "@/components/PasekMobilny";
import { Pojawianie } from "@/components/Pojawianie";
import { Stopka } from "@/components/Stopka";
import { grupyUslug } from "@/lib/dane";
import { ADRES, dostawca, kanal, katalog } from "@/lib/daneStrukturalne";
import { gliwice, katowice, wroclaw, zakopane } from "@/lib/podstronyMiast";
import type { Podstrona } from "./typy";

// Cztery miasta razem z okolicznymi miejscowościami, bez powtórzeń.
const OBSZAR = [...new Set([gliwice, katowice, wroclaw, zakopane].flatMap((m) => [m.nazwa, ...m.okolice.miejscowosci]))];

export function metadanePodstrony(p: Podstrona): Metadata {
  return {
    title: p.tytul,
    description: p.opis,
    alternates: { canonical: `/${p.slug}` },
    openGraph: {
      type: "website",
      locale: "pl_PL",
      siteName: "Pogotowie Sanitarne",
      url: `/${p.slug}`,
      title: p.tytul,
      description: p.opis,
      images: "/opengraph-image.jpg",
    },
  };
}

// Wspólna oprawa podstron usług: nagłówek, formularz, stopka i dane strukturalne. Układ treści należy do podstrony.
export function Szkielet({ p, children }: { p: Podstrona; children: ReactNode }) {
  const url = `${ADRES}/${p.slug}`;
  const grupa = grupyUslug.find((g) => g.slug && g.uslugi.some((u) => u.slug === p.slug));
  // Strona grupy wymienia wszystkie swoje usługi z adresami ich podstron.
  const wlasna = grupyUslug.find((g) => g.slug === p.slug);
  const okruszki = [
    { name: "Strona główna", item: `${ADRES}/` },
    ...(grupa ? [{ name: grupa.krotkaNazwa ?? grupa.nazwa, item: `${ADRES}/${grupa.slug}` }] : []),
    { name: p.nazwa, item: url },
  ];
  const dane = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": wlasna ? "CollectionPage" : "WebPage",
        "@id": `${url}#strona`,
        url,
        name: p.h1,
        description: p.opis,
        inLanguage: "pl-PL",
        isPartOf: { "@id": `${ADRES}/#strona` },
        about: { "@id": `${url}#usluga` },
        breadcrumb: { "@id": `${url}#okruszki` },
      },
      {
        "@type": "Service",
        "@id": `${url}#usluga`,
        name: p.nazwa,
        description: p.opis,
        url,
        serviceType: p.hasla,
        ...(grupa && { category: grupa.nazwa }),
        availableChannel: kanal(url),
        provider: dostawca,
        areaServed: [
          ...OBSZAR.map((name) => ({ "@type": "City", name })),
          { "@type": "Country", name: "Polska" },
        ],
        ...(wlasna && { hasOfferCatalog: katalog(p.nazwa, wlasna.uslugi) }),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#okruszki`,
        itemListElement: okruszki.map((o, i) => ({ "@type": "ListItem", position: i + 1, ...o })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#pytania`,
        mainEntity: p.pytania.lista
          .filter((q) => !q.szkic)
          .map((q) => ({
            "@type": "Question",
            name: q.pytanie,
            acceptedAnswer: { "@type": "Answer", text: q.odpowiedz },
          })),
      },
    ],
  };

  return (
    <>
      <Naglowek />
      <main id="tresc">
        {children}
        <Kontakt sytuacja={p.sytuacja} />
      </main>
      <Stopka />
      <PasekMobilny />
      <Pojawianie />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dane).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
