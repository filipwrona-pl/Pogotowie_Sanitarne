import { KontaktStrona } from "@/components/KontaktStrona";
import { Oprawa } from "@/components/Oprawa";
import { pytaniaKontakt } from "@/lib/dane";
import { ADRES, firmaPelna, okruszkiDane, pytaniaDane, witryna } from "@/lib/daneStrukturalne";
import { metadaneStrony } from "@/lib/metadane";

const tytul = "Pogotowie Sanitarne: kontakt i telefon 508 924 141";
const opis =
  "Pogotowie Sanitarne: tel. 508 924 141, codziennie 8–20. Sprzątanie po zgonie, zalaniu, pożarze i z ubezpieczenia. Gliwice, Katowice, Wrocław, Zakopane.";

export const metadata = metadaneStrony("/kontakt", tytul, opis);

const daneStrukturalne = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${ADRES}/kontakt#strona`,
      url: `${ADRES}/kontakt`,
      name: "Kontakt z Pogotowiem Sanitarnym",
      description: opis,
      inLanguage: "pl-PL",
      isPartOf: witryna,
      about: { "@id": `${ADRES}/#firma` },
      breadcrumb: { "@id": `${ADRES}/kontakt#okruszki` },
    },
    firmaPelna,
    okruszkiDane([{ name: "Kontakt", item: `${ADRES}/kontakt` }], `${ADRES}/kontakt#okruszki`),
    pytaniaDane(pytaniaKontakt, `${ADRES}/kontakt#pytania`),
  ],
};

export default function StronaKontaktu() {
  return (
    <Oprawa sciezka="/kontakt" dane={daneStrukturalne}>
      <KontaktStrona />
    </Oprawa>
  );
}
