import { Hero } from "@/components/Hero";
import { Dowod } from "@/components/Dowod";
import { Oprawa } from "@/components/Oprawa";
import { Realizacje } from "@/components/Realizacje";
import { Nachodzenie } from "@/components/Nachodzenie";
import { Uslugi } from "@/components/Uslugi";
import { Obszar } from "@/components/Obszar";
import { Pytania } from "@/components/Pytania";
import { Kontakt } from "@/components/Kontakt";
import { Wstep } from "@/components/Wstep";
import { grupyUslug, pytania } from "@/lib/dane";
import { ADRES, firmaPelna, obszarFirmy, pytaniaDane, witryna } from "@/lib/daneStrukturalne";

// Cztery główne usługi jako osobne pozycje w danych strukturalnych.
const glowneUslugi = grupyUslug
  .flatMap((g) => g.uslugi)
  .filter((u) =>
    [
      "sprzatanie-po-zgonie",
      "sprzatanie-po-zalaniu",
      "sprzatanie-po-pozarze",
      "sprzatanie-z-ubezpieczenia",
    ].includes(u.slug),
  );

const daneStrukturalne = {
  "@context": "https://schema.org",
  "@graph": [
    firmaPelna,
    {
      "@type": "WebPage",
      "@id": `${ADRES}/#glowna`,
      url: `${ADRES}/`,
      name: "Sprzątanie po zgonie, zalaniu i pożarze",
      inLanguage: "pl-PL",
      isPartOf: { "@id": witryna["@id"] },
      about: { "@id": firmaPelna["@id"] },
      mentions: glowneUslugi.map((u) => ({ "@id": `${ADRES}/${u.slug}#usluga` })),
    },
    ...glowneUslugi.map((u) => ({
      "@type": "Service",
      "@id": `${ADRES}/${u.slug}#usluga`,
      name: u.nazwa,
      serviceType: u.nazwa,
      description: u.opis,
      url: `${ADRES}/${u.slug}`,
      provider: { "@id": `${ADRES}/#firma` },
      areaServed: obszarFirmy,
    })),
    {
      ...witryna,
      alternateName: "pogotowiesanitarne.pl",
      inLanguage: "pl-PL",
      publisher: { "@id": firmaPelna["@id"] },
    },
    pytaniaDane(pytania),
  ],
};

export default function StronaGlowna() {
  return (
    <>
      <Wstep />
      <Oprawa sciezka="/" dane={daneStrukturalne}>
        <Hero />
        <Nachodzenie>
          <Dowod />
          <Realizacje />
        </Nachodzenie>
        <Uslugi />
        <Obszar />
        <Pytania />
        <Kontakt />
      </Oprawa>
    </>
  );
}
