import { artykuly } from "@/artykuly";
import { Blog } from "@/components/Blog";
import { Oprawa } from "@/components/Oprawa";
import { pytaniaBlog } from "@/lib/dane";
import { ADRES, okruszkiDane, pytaniaDane, witryna } from "@/lib/daneStrukturalne";
import { metadaneStrony } from "@/lib/metadane";

const tytul = "Blog Pogotowia Sanitarnego: porady przed sprzątaniem";
const opis =
  "Co zrobić po śmierci bliskiej osoby, zalaniu lub pożarze i jak zgłosić szkodę z ubezpieczenia. Gliwice, Katowice, Wrocław, Zakopane i okolice.";

export const metadata = metadaneStrony("/blog", tytul, opis);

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
      isPartOf: witryna,
      publisher: { "@id": `${ADRES}/#firma` },
      blogPost: artykuly.map((a) => ({
        "@type": "BlogPosting",
        "@id": `${ADRES}/blog/${a.slug}#artykul`,
        headline: a.tytul,
        url: `${ADRES}/blog/${a.slug}`,
        datePublished: a.data,
      })),
    },
    okruszkiDane([{ name: "Blog", item: `${ADRES}/blog` }], `${ADRES}/blog#okruszki`),
    pytaniaDane(pytaniaBlog),
  ],
};

export default function StronaBloga() {
  return (
    <Oprawa sciezka="/blog" dane={daneStrukturalne}>
      <Blog />
    </Oprawa>
  );
}
