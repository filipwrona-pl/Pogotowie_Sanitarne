import { Naglowek } from "@/components/Naglowek";
import { Hero } from "@/components/Hero";
import { Dowod } from "@/components/Dowod";
import { Realizacje } from "@/components/Realizacje";
import { Nachodzenie } from "@/components/Nachodzenie";
import { Uslugi } from "@/components/Uslugi";
import { Obszar } from "@/components/Obszar";
import { Pytania } from "@/components/Pytania";
import { Kontakt } from "@/components/Kontakt";
import { Stopka } from "@/components/Stopka";
import { PasekMobilny } from "@/components/PasekMobilny";
import { Pojawianie } from "@/components/Pojawianie";
import { Wstep } from "@/components/Wstep";
import { firma, grupyUslug, miasta, pytania } from "@/lib/dane";

const ADRES = "https://pogotowiesanitarne.pl";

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
      "@type": "LocalBusiness",
      "@id": "https://pogotowiesanitarne.pl/#firma",
      name: firma.nazwa,
      url: "https://pogotowiesanitarne.pl/",
      telephone: "+48508924141",
      email: firma.email,
      foundingDate: String(firma.odRoku),
      logo: `${ADRES}/icon.png`,
      image: `${ADRES}/opengraph-image.jpg`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "ul. Tarnogórska 10",
        postalCode: "44-102",
        addressLocality: "Gliwice",
        addressCountry: "PL",
      },
      areaServed: obszar,
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "20:00",
      },
      sameAs: [firma.fixlyUrl],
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
      "@id": "https://pogotowiesanitarne.pl/#strona",
      url: "https://pogotowiesanitarne.pl/",
      name: firma.nazwa,
      inLanguage: "pl-PL",
    },
    {
      "@type": "FAQPage",
      mainEntity: pytania
        .filter((p) => !p.szkic)
        .map((p) => ({
          "@type": "Question",
          name: p.pytanie,
          acceptedAnswer: { "@type": "Answer", text: p.odpowiedz },
        })),
    },
  ],
};

export default function StronaGlowna() {
  return (
    <>
      <Wstep />
      <Naglowek />
      <main id="tresc">
        <Hero />
        <Nachodzenie>
          <Dowod />
          <Realizacje />
        </Nachodzenie>
        <Uslugi />
        <Obszar />
        <Pytania />
        <Kontakt />
      </main>
      <Stopka />
      <PasekMobilny />
      <Pojawianie />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(daneStrukturalne).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
