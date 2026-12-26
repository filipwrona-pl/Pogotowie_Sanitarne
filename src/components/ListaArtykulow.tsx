"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

export type PozycjaListy = {
  slug: string;
  tytul: string;
  wstep: string;
  temat: string;
  data: string;
  dataSlownie: string;
  zdjecie: StaticImageData;
  alt: string;
  kadr?: string;
};

const WSZYSTKIE = "Wszystkie";

// Filtry i szerokie wiersze. Temat ma filtr dopiero wtedy, gdy jest w nim artykuł.
// Wszystkie artykuły są w HTML, filtr tylko je ukrywa.
export function ListaArtykulow({ artykuly }: { artykuly: PozycjaListy[] }) {
  const [wybrany, setWybrany] = useState(WSZYSTKIE);
  const tematy = [WSZYSTKIE, ...new Set(artykuly.map((a) => a.temat))];

  const widoczne = artykuly.filter((a) => wybrany === WSZYSTKIE || a.temat === wybrany).length;

  return (
    <>
      <p aria-live="polite" className="sr-only">
        {wybrany === WSZYSTKIE ? "" : `Temat ${wybrany}, liczba artykułów: ${widoczne}`}
      </p>
      <div role="group" aria-label="Temat artykułów" className="blog-filtry">
        {tematy.map((t) => (
          <button key={t} type="button" aria-pressed={wybrany === t} onClick={() => setWybrany(t)}>
            {t}
          </button>
        ))}
      </div>
      <ul data-bez-pojaw className="mt-6 border-b border-linia-2 lg:mt-10">
        {artykuly.map((a) => (
          <li key={a.slug} hidden={wybrany !== WSZYSTKIE && wybrany !== a.temat} className="border-t border-linia-2">
            <article className="blog-wiersz">
              <div className="blog-wiersz-zdjecie">
                <Image
                  src={a.zdjecie}
                  alt={a.alt}
                  sizes="(min-width: 1024px) 480px, (min-width: 640px) 38vw, 160px"
                  placeholder="blur"
                  style={{ objectPosition: a.kadr }}
                />
              </div>
              <div className="blog-wiersz-tekst">
                <h3>
                  <a href={`/blog/${a.slug}`}>{a.tytul}</a>
                </h3>
                <p className="blog-wiersz-wstep">{a.wstep}</p>
                <p className="blog-wiersz-dane">
                  <time dateTime={a.data}>{a.dataSlownie}</time>
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
