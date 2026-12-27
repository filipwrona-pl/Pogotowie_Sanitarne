import { ONas } from "@/components/ONas";
import { Oprawa } from "@/components/Oprawa";
import { firma } from "@/lib/dane";
import { ADRES } from "@/lib/daneStrukturalne";
import { metadaneStrony } from "@/lib/metadane";

const tytul = "O nas: firma od 2009 roku | Pogotowie Sanitarne Gliwice";
const opis =
  "Od 2009 roku. Sprzątanie po zgonie, zalaniu i pożarze oraz z ubezpieczenia: Gliwice, Katowice, Wrocław, Zakopane i okolice. Zadzwoń: 508 924 141.";

export const metadata = metadaneStrony("/o-nas", tytul, opis);

const daneStrukturalne = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${ADRES}/o-nas#strona`,
  url: `${ADRES}/o-nas`,
  name: "O nas: Pogotowie Sanitarne z Gliwic",
  description: opis,
  inLanguage: "pl-PL",
  dateModified: firma.faktyZDnia,
  isPartOf: { "@id": `${ADRES}/#strona` },
  about: { "@id": `${ADRES}/#firma` },
};

export default function StronaONas() {
  return (
    <Oprawa sciezka="/o-nas" dane={daneStrukturalne}>
      <ONas />
    </Oprawa>
  );
}
