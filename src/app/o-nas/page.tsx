import type { Metadata } from "next";
import { ONas } from "@/components/ONas";
import { Naglowek } from "@/components/Naglowek";
import { PasekMobilny } from "@/components/PasekMobilny";
import { Pojawianie } from "@/components/Pojawianie";
import { Stopka } from "@/components/Stopka";

const ADRES = "https://pogotowiesanitarne.pl";
const tytul = "O nas: firma od 2009 roku | Pogotowie Sanitarne Gliwice";
const opis =
  "Od 2009 roku. Sprzątanie po zgonie, zalaniu i pożarze oraz z ubezpieczenia: Gliwice, Katowice, Wrocław, Zakopane i okolice. Zadzwoń: 508 924 141.";

export const metadata: Metadata = {
  title: tytul,
  description: opis,
  alternates: { canonical: "/o-nas" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "Pogotowie Sanitarne",
    url: "/o-nas",
    title: tytul,
    description: opis,
    images: "/opengraph-image.jpg",
  },
};

const daneStrukturalne = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${ADRES}/o-nas#strona`,
  url: `${ADRES}/o-nas`,
  name: "O nas: Pogotowie Sanitarne z Gliwic",
  description: opis,
  inLanguage: "pl-PL",
  isPartOf: { "@id": `${ADRES}/#strona` },
  about: { "@id": `${ADRES}/#firma` },
};

export default function StronaONas() {
  return (
    <>
      <Naglowek />
      <main id="tresc">
        <ONas />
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
