import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { artykuly } from "@/artykuly";
import { ArtykulStrona } from "@/components/ArtykulStrona";
import { Oprawa } from "@/components/Oprawa";
import { firma } from "@/lib/dane";
import { ADRES, okruszkiDane, pytaniaDane } from "@/lib/daneStrukturalne";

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
  const firmaRef = { "@type": "Organization", "@id": `${ADRES}/#firma`, name: firma.nazwa, url: `${ADRES}/`, logo: `${ADRES}/icon.png` };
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
        about: { "@id": `${ADRES}/${a.usluga.slug}#usluga` },
      },
      okruszkiDane([
        { name: "Blog", item: `${ADRES}/blog` },
        { name: a.tytul, item: url },
      ]),
      pytaniaDane(a.pytania),
    ],
  };

  return (
    <Oprawa sciezka={`/blog/${a.slug}`} dane={daneStrukturalne}>
      <ArtykulStrona artykul={a} />
    </Oprawa>
  );
}
