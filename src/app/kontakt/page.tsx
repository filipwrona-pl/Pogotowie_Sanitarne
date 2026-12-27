import { KontaktStrona } from "@/components/KontaktStrona";
import { Oprawa } from "@/components/Oprawa";
import { ADRES } from "@/lib/daneStrukturalne";
import { metadaneStrony } from "@/lib/metadane";

const tytul = "Kontakt i telefon: Gliwice, Katowice | Pogotowie Sanitarne";
const opis =
  "Zadzwoń: 508 924 141, codziennie 8–20. Sprzątanie po zgonie, zalaniu i pożarze, także z ubezpieczenia. Gliwice, Katowice, Wrocław, Zakopane i okolice.";

export const metadata = metadaneStrony("/kontakt", tytul, opis);

const daneStrukturalne = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${ADRES}/kontakt#strona`,
  url: `${ADRES}/kontakt`,
  name: "Kontakt z Pogotowiem Sanitarnym",
  description: opis,
  inLanguage: "pl-PL",
  isPartOf: { "@id": `${ADRES}/#strona` },
  about: { "@id": `${ADRES}/#firma` },
};

export default function StronaKontaktu() {
  return (
    <Oprawa sciezka="/kontakt" dane={daneStrukturalne}>
      <KontaktStrona />
    </Oprawa>
  );
}
