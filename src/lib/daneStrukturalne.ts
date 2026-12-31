import { firma, grupyUslug, miasta, type Pytanie } from "./dane";
import { oddzialy } from "./dzialy";

// Części danych strukturalnych wspólne dla wszystkich stron.
export const ADRES = "https://pogotowiesanitarne.pl";

export const dostawca = {
  "@type": "LocalBusiness",
  "@id": `${ADRES}/#firma`,
  name: firma.nazwa,
  url: `${ADRES}/`,
  logo: `${ADRES}/icon.png`,
  telephone: "+48508924141",
  email: firma.email,
  image: `${ADRES}/pogotowie-sanitarne.jpg`,
  sameAs: [firma.fixlyUrl],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "20:00",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "ul. Tarnogórska 10",
    postalCode: "44-102",
    addressLocality: "Gliwice",
    addressRegion: "śląskie",
    addressCountry: "PL",
  },
};

// Strona jako całość; podstrony odwołują się do niej w isPartOf.
export const witryna = {
  "@type": "WebSite",
  "@id": `${ADRES}/#strona`,
  url: `${ADRES}/`,
  name: firma.nazwa,
};

export const obszarFirmy = [
  ...miasta.filter((m) => m.slug !== "cala-polska").map((m) => ({ "@type": "City", name: m.nazwa })),
  { "@type": "Country", name: "Polska" },
];

export const kanal = (url: string) => ({
  "@type": "ServiceChannel",
  serviceUrl: `${url}#kontakt`,
  servicePhone: { "@type": "ContactPoint", telephone: "+48508924141", contactType: "customer service", availableLanguage: "pl" },
});

export const katalog = (name: string, uslugi: { slug: string; nazwa: string; opis: string }[]) => ({
  "@type": "OfferCatalog",
  name,
  itemListElement: uslugi.map((u) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      "@id": `${ADRES}/${u.slug}#usluga`,
      name: u.nazwa,
      description: u.opis,
      url: `${ADRES}/${u.slug}`,
    },
  })),
});

const punkt = (contactType: string, telefon: string, email: string, areaServed?: object) => ({
  "@type": "ContactPoint",
  contactType,
  telephone: `+48${telefon.replaceAll(" ", "")}`,
  email,
  availableLanguage: "pl",
  ...(areaServed && { areaServed }),
});

// Pełny opis firmy: strona główna, O nas i Kontakt. Pozostałe strony mają skrócony (dostawca).
export const firmaPelna = {
  ...dostawca,
  legalName: "Pogotowie Sanitarne Bartłomiej Wójcik",
  description:
    "Sprzątanie po zgonie, zalaniu i pożarze, także z ubezpieczenia. Dezynfekcja, dezynsekcja, deratyzacja i usługi dla budynków. Gliwice, Katowice, Wrocław, Zakopane z okolicami i cała Polska.",
  foundingDate: String(firma.odRoku),
  taxID: firma.nip.replaceAll(" ", ""),
  areaServed: obszarFirmy,
  knowsAbout: grupyUslug.flatMap((g) => g.uslugi.map((u) => u.nazwa)),
  contactPoint: [
    punkt("customer service", firma.telefon, firma.email),
    punkt("sales", firma.biuro[0], firma.emailOferty),
    punkt("customer service", oddzialy[0].telefon, oddzialy[0].email, { "@type": "City", name: "Zakopane" }),
    punkt("customer service", oddzialy[1].telefon, oddzialy[1].email, { "@type": "City", name: "Wrocław" }),
  ],
  hasOfferCatalog: katalog("Usługi Pogotowia Sanitarnego", grupyUslug.flatMap((g) => g.uslugi)),
};

export const pytaniaDane = (lista: Pytanie[], id?: string) => ({
  "@type": "FAQPage",
  ...(id && { "@id": id }),
  mainEntity: lista
    .filter((p) => !p.szkic)
    .map((p) => ({
      "@type": "Question",
      name: p.pytanie,
      acceptedAnswer: { "@type": "Answer", text: p.odpowiedz },
    })),
});

// Pierwsza pozycja, strona główna, dopisuje się sama.
export const okruszkiDane = (pozycje: { name: string; item: string }[], id?: string) => ({
  "@type": "BreadcrumbList",
  ...(id && { "@id": id }),
  itemListElement: [{ name: "Strona główna", item: `${ADRES}/` }, ...pozycje].map((o, i) => ({
    "@type": "ListItem",
    position: i + 1,
    ...o,
  })),
});
