import type { ReactNode } from "react";
import { MiastoStrona } from "@/components/MiastoStrona";
import { Oprawa } from "@/components/Oprawa";
import { grupyUslug } from "./dane";
import { ADRES, dostawca, kanal, katalog, okruszkiDane, pytaniaDane } from "./daneStrukturalne";
import { metadaneStrony } from "./metadane";
import type { PodstronaMiasta } from "./podstronyMiast";

const GLOWNE = ["sprzatanie-po-zgonie", "sprzatanie-po-zalaniu", "sprzatanie-po-pozarze", "sprzatanie-z-ubezpieczenia"];

export const metadaneMiasta = (m: PodstronaMiasta) => metadaneStrony(`/${m.slug}`, m.tytul, m.opis);

export function StronaMiasta({
  m,
  rysunek,
  panorama,
  uslugi,
  dzielnice,
  children,
}: {
  m: PodstronaMiasta;
  rysunek: ReactNode;
  panorama?: boolean;
  uslugi?: ReactNode;
  dzielnice: ReactNode;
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
      okruszkiDane([{ name: m.nazwa, item: url }], `${url}#okruszki`),
      pytaniaDane(m.pytania.lista, `${url}#pytania`),
    ],
  };

  return (
    <Oprawa sciezka={`/${m.slug}`} dane={dane}>
      <MiastoStrona m={m} rysunek={rysunek} panorama={panorama} uslugi={uslugi} dzielnice={dzielnice}>
        {children}
      </MiastoStrona>
    </Oprawa>
  );
}
