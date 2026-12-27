import { firma, type Pytanie } from "./dane";

// Części danych strukturalnych wspólne dla wszystkich stron.
export const ADRES = "https://pogotowiesanitarne.pl";

export const dostawca = {
  "@type": "LocalBusiness",
  "@id": `${ADRES}/#firma`,
  name: firma.nazwa,
  url: `${ADRES}/`,
  telephone: "+48508924141",
  email: firma.email,
  image: `${ADRES}/opengraph-image.jpg`,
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
    addressCountry: "PL",
  },
};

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
