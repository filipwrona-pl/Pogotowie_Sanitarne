import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MiastoStrona } from "@/components/MiastoStrona";
import { Naglowek } from "@/components/Naglowek";
import { PasekMobilny } from "@/components/PasekMobilny";
import { Pojawianie } from "@/components/Pojawianie";
import { Stopka } from "@/components/Stopka";
import { grupyUslug } from "./dane";
import { ADRES, dostawca, kanal, katalog } from "./daneStrukturalne";
import type { PodstronaMiasta } from "./podstronyMiast";

const GLOWNE = ["sprzatanie-po-zgonie", "sprzatanie-po-zalaniu", "sprzatanie-po-pozarze", "sprzatanie-z-ubezpieczenia"];

export function metadaneMiasta(m: PodstronaMiasta): Metadata {
  return {
    title: m.tytul,
    description: m.opis,
    alternates: { canonical: `/${m.slug}` },
    openGraph: {
      type: "website",
      locale: "pl_PL",
      siteName: "Pogotowie Sanitarne",
      url: `/${m.slug}`,
      title: m.tytul,
      description: m.opis,
      images: "/opengraph-image.jpg",
    },
  };
}

export function StronaMiasta({
  m,
  uslugi,
  dzielnice,
  children,
}: {
  m: PodstronaMiasta;
  uslugi?: ReactNode;
  dzielnice?: ReactNode;
  children: ReactNode;
}) {
  const url = `${ADRES}/${m.slug}`;
  const wszystkie = grupyUslug.flatMap((g) => g.uslugi);
  const uslugiMiasta = [...GLOWNE, ...m.inne.slugi].flatMap((slug) => wszystkie.find((u) => u.slug === slug) ?? []);
  const dane = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#strona`,
        url,
        name: m.h1,
        description: m.opis,
        inLanguage: "pl-PL",
        isPartOf: { "@id": `${ADRES}/#strona` },
        about: { "@id": `${url}#usluga` },
        breadcrumb: { "@id": `${url}#okruszki` },
      },
      {
        "@type": "Service",
        "@id": `${url}#usluga`,
        name: m.h1,
        description: m.opis,
        url,
        serviceType: ["Sprzątanie po zgonie", "Sprzątanie po zalaniu", "Sprzątanie po pożarze", "Sprzątanie z ubezpieczenia"],
        availableChannel: kanal(url),
        provider: dostawca,
        areaServed: [
          { "@type": "City", name: m.nazwa, containedInPlace: { "@type": "AdministrativeArea", name: m.wojewodztwo } },
          ...m.okolice.miejscowosci.map((name) => ({ "@type": "Place", name })),
        ],
        hasOfferCatalog: katalog(`${m.nazwa}: usługi`, uslugiMiasta),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#okruszki`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Strona główna", item: `${ADRES}/` },
          { "@type": "ListItem", position: 2, name: m.nazwa, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#pytania`,
        mainEntity: m.pytania.lista
          .filter((p) => !p.szkic)
          .map((p) => ({
            "@type": "Question",
            name: p.pytanie,
            acceptedAnswer: { "@type": "Answer", text: p.odpowiedz },
          })),
      },
    ],
  };

  return (
    <>
      <Naglowek />
      <main id="tresc">
        <MiastoStrona m={m} uslugi={uslugi} dzielnice={dzielnice}>
          {children}
        </MiastoStrona>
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
