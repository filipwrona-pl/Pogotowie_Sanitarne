import type { ReactNode } from "react";
import { Kontakt } from "@/components/Kontakt";
import { Oprawa } from "@/components/Oprawa";
import { grupyUslug } from "@/lib/dane";
import { ADRES, dostawca, kanal, katalog, okruszkiDane, pytaniaDane } from "@/lib/daneStrukturalne";
import { metadaneStrony } from "@/lib/metadane";
import { gliwice, katowice, wroclaw, zakopane } from "@/lib/podstronyMiast";
import type { Podstrona } from "./typy";

// Cztery miasta razem z okolicznymi miejscowościami, bez powtórzeń.
const OBSZAR = [...new Set([gliwice, katowice, wroclaw, zakopane].flatMap((m) => [m.nazwa, ...m.okolice.miejscowosci]))];

export const metadanePodstrony = (p: Podstrona) => metadaneStrony(`/${p.slug}`, p.tytul, p.opis);

// Wspólna oprawa podstron usług: nagłówek, formularz, stopka i dane strukturalne. Układ treści należy do podstrony.
export function Szkielet({ p, children }: { p: Podstrona; children: ReactNode }) {
  const url = `${ADRES}/${p.slug}`;
  const grupa = grupyUslug.find((g) => g.slug && g.uslugi.some((u) => u.slug === p.slug));
  // Strona grupy wymienia wszystkie swoje usługi z adresami ich podstron.
  const wlasna = grupyUslug.find((g) => g.slug === p.slug);
  const okruszki = [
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
      okruszkiDane(okruszki, `${url}#okruszki`),
      pytaniaDane(p.pytania.lista, `${url}#pytania`),
    ],
  };

  return (
    <Oprawa sciezka={`/${p.slug}`} dane={dane}>
      {children}
      <Kontakt sytuacja={p.sytuacja} />
    </Oprawa>
  );
}
