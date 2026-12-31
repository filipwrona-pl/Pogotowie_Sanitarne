import { ONas } from "@/components/ONas";
import { Oprawa } from "@/components/Oprawa";
import { firma, pytaniaONas } from "@/lib/dane";
import { ADRES, firmaPelna, okruszkiDane, pytaniaDane, witryna } from "@/lib/daneStrukturalne";
import { metadaneStrony } from "@/lib/metadane";

const tytul = "O nas: Pogotowie Sanitarne z Gliwic, firma od 2009 roku";
const opis =
  "Pogotowie Sanitarne z Gliwic, od 2009 roku. Sprzątanie po zgonie, zalaniu, pożarze i z ubezpieczenia, także Katowice, Wrocław i Zakopane. Tel. 508 924 141.";

export const metadata = metadaneStrony("/o-nas", tytul, opis);

const daneStrukturalne = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${ADRES}/o-nas#strona`,
      url: `${ADRES}/o-nas`,
      name: "O nas: Pogotowie Sanitarne z Gliwic",
      description: opis,
      inLanguage: "pl-PL",
      dateModified: firma.faktyZDnia,
      isPartOf: witryna,
      about: { "@id": `${ADRES}/#firma` },
      breadcrumb: { "@id": `${ADRES}/o-nas#okruszki` },
    },
    firmaPelna,
    okruszkiDane([{ name: "O nas", item: `${ADRES}/o-nas` }], `${ADRES}/o-nas#okruszki`),
    pytaniaDane(pytaniaONas, `${ADRES}/o-nas#pytania`),
  ],
};

export default function StronaONas() {
  return (
    <Oprawa sciezka="/o-nas" dane={daneStrukturalne}>
      <ONas />
    </Oprawa>
  );
}
