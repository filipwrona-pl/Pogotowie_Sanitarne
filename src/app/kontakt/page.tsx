import type { Metadata } from "next";
import { KontaktStrona } from "@/components/KontaktStrona";
import { Naglowek } from "@/components/Naglowek";
import { PasekMobilny } from "@/components/PasekMobilny";
import { Pojawianie } from "@/components/Pojawianie";
import { Stopka } from "@/components/Stopka";

const ADRES = "https://pogotowiesanitarne.pl";
const tytul = "Kontakt i telefon: Gliwice, Katowice | Pogotowie Sanitarne";
const opis =
  "Zadzwoń: 508 924 141, codziennie 8–20. Sprzątanie po zgonie, zalaniu i pożarze, także z ubezpieczenia. Gliwice, Katowice, Wrocław, Zakopane i okolice.";

export const metadata: Metadata = {
  title: tytul,
  description: opis,
  alternates: { canonical: "/kontakt" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "Pogotowie Sanitarne",
    url: "/kontakt",
    title: tytul,
    description: opis,
    images: "/opengraph-image.jpg",
  },
};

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
    <>
      <Naglowek />
      <main id="tresc">
        <KontaktStrona />
      </main>
      <Stopka />
      <PasekMobilny />
      <Pojawianie />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(daneStrukturalne).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
