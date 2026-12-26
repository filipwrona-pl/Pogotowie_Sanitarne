import type { Metadata } from "next";
import { artykuly } from "@/artykuly";
import { Blog } from "@/components/Blog";
import { Naglowek } from "@/components/Naglowek";
import { PasekMobilny } from "@/components/PasekMobilny";
import { Pojawianie } from "@/components/Pojawianie";
import { Stopka } from "@/components/Stopka";
import { pytaniaBlog } from "@/lib/dane";

const ADRES = "https://pogotowiesanitarne.pl";
const tytul = "Blog: poradnik po zgonie, zalaniu i pożarze";
const opis =
  "Co zrobić po zgonie, zalaniu i pożarze i jak zgłosić szkodę z ubezpieczenia. Pomagamy w Gliwicach, Katowicach, Wrocławiu, Zakopanem i okolicach.";

export const metadata: Metadata = {
  title: tytul,
  description: opis,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "Pogotowie Sanitarne",
    url: "/blog",
    title: tytul,
    description: opis,
    images: "/opengraph-image.jpg",
  },
};

const daneStrukturalne = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": `${ADRES}/blog#blog`,
      url: `${ADRES}/blog`,
      name: tytul,
      description: opis,
      inLanguage: "pl-PL",
      isPartOf: { "@id": `${ADRES}/#strona` },
      publisher: { "@id": `${ADRES}/#firma` },
      blogPost: artykuly.map((a) => ({
        "@type": "BlogPosting",
        "@id": `${ADRES}/blog/${a.slug}#artykul`,
        headline: a.tytul,
        url: `${ADRES}/blog/${a.slug}`,
        datePublished: a.data,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: pytaniaBlog.map((p) => ({
        "@type": "Question",
        name: p.pytanie,
        acceptedAnswer: { "@type": "Answer", text: p.odpowiedz },
      })),
    },
  ],
};

export default function StronaBloga() {
  return (
    <>
      <Naglowek />
      <main id="tresc">
        <Blog />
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
