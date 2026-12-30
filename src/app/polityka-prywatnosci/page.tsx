import { Oprawa } from "@/components/Oprawa";
import { Polityka } from "@/components/Polityka";
import { ADRES, okruszkiDane, witryna } from "@/lib/daneStrukturalne";
import { metadaneStrony } from "@/lib/metadane";
import { statystyki } from "@/lib/pomiar";
import { aktualizacja } from "@/lib/polityka";

const tytul = "Polityka prywatności | Pogotowie Sanitarne";
const opis = `Jakie dane zbiera Pogotowie Sanitarne z Gliwic, po co, jak długo je trzyma i jak je usunąć. ${
  statystyki ? "Zasady cookies i zgody na statystyki." : "Strona nie używa plików cookies."
}`;
const url = `${ADRES}/polityka-prywatnosci`;

export const metadata = metadaneStrony("/polityka-prywatnosci", tytul, opis);

const daneStrukturalne = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${url}#strona`,
      url,
      name: "Polityka prywatności",
      description: opis,
      inLanguage: "pl-PL",
      dateModified: aktualizacja.data,
      isPartOf: witryna,
      publisher: { "@id": `${ADRES}/#firma` },
      breadcrumb: { "@id": `${url}#okruszki` },
    },
    okruszkiDane([{ name: "Polityka prywatności", item: url }], `${url}#okruszki`),
  ],
};

export default function StronaPolityki() {
  return (
    <Oprawa sciezka="/polityka-prywatnosci" dane={daneStrukturalne} pasek={false}>
      <Polityka />
    </Oprawa>
  );
}
