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
import { firma, grupyUslug, miasta, pytania } from "@/lib/dane";
import { ADRES, dostawca, pytaniaDane } from "@/lib/daneStrukturalne";

const obszar = [
  ...miasta
    .filter((m) => m.slug !== "cala-polska")
    .map((m) => ({ "@type": "City", name: m.nazwa })),
  { "@type": "Country", name: "Polska" },
];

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
    {
      ...dostawca,
      foundingDate: String(firma.odRoku),
      logo: `${ADRES}/icon.png`,
      areaServed: obszar,
    },
    ...glowneUslugi.map((u) => ({
      "@type": "Service",
      "@id": `${ADRES}/#${u.slug}`,
      name: u.nazwa,
      serviceType: u.nazwa,
      description: u.opis,
      url: `${ADRES}/${u.slug}`,
      provider: { "@id": `${ADRES}/#firma` },
      areaServed: obszar,
    })),
    {
      "@type": "WebSite",
      "@id": `${ADRES}/#strona`,
      url: `${ADRES}/`,
      name: firma.nazwa,
      alternateName: "pogotowiesanitarne.pl",
      inLanguage: "pl-PL",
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
