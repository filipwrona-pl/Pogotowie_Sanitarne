import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { artykuly } from "@/artykuly";
import { ArtykulStrona } from "@/components/ArtykulStrona";
import { Naglowek } from "@/components/Naglowek";
import { PasekMobilny } from "@/components/PasekMobilny";
import { Pojawianie } from "@/components/Pojawianie";
import { Stopka } from "@/components/Stopka";
import { firma } from "@/lib/dane";

const ADRES = "https://pogotowiesanitarne.pl";

export const dynamicParams = false;
export const generateStaticParams = () => artykuly.map((a) => ({ slug: a.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = artykuly.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.tytulGoogle,
    description: a.opisGoogle,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: {
      type: "article",
      locale: "pl_PL",
      siteName: firma.nazwa,
      url: `/blog/${a.slug}`,
      title: a.tytul,
      description: a.opisGoogle,
      publishedTime: a.data,
      images: { url: a.zdjecie.src, width: a.zdjecie.width, height: a.zdjecie.height, alt: a.alt },
    },
  };
}

export default async function StronaArtykulu({ params }: Props) {
  const { slug } = await params;
  const a = artykuly.find((x) => x.slug === slug);
  if (!a) notFound();

  const url = `${ADRES}/blog/${a.slug}`;
  const firmaRef = { "@type": "Organization", "@id": `${ADRES}/#firma`, name: firma.nazwa, url: `${ADRES}/` };
  const daneStrukturalne = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#artykul`,
        mainEntityOfPage: url,
        headline: a.tytul,
        description: a.opisGoogle,
        image: `${ADRES}${a.zdjecie.src}`,
        datePublished: a.data,
        dateModified: a.data,
        inLanguage: "pl-PL",
        author: firmaRef,
        publisher: firmaRef,
        isPartOf: { "@id": `${ADRES}/blog#blog` },
        about: { "@id": `${ADRES}/#${a.usluga.slug}` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Strona główna", item: `${ADRES}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${ADRES}/blog` },
          { "@type": "ListItem", position: 3, name: a.tytul, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: a.pytania.map((p) => ({
          "@type": "Question",
          name: p.pytanie,
          acceptedAnswer: { "@type": "Answer", text: p.odpowiedz },
        })),
      },
    ],
  };

  return (
    <>
      <Naglowek />
      <main id="tresc">
        <ArtykulStrona artykul={a} />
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
