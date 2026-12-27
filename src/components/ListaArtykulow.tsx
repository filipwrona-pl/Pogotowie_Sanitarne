import Image from "@/components/Zdjecie";
import type { StaticImageData } from "next/image";
import { Wybor } from "@/components/klient/Wybor";
import { naStart } from "@/lib/wybor";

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

const wybor = naStart("0");

// Filtry i szerokie wiersze. Temat ma filtr dopiero wtedy, gdy jest w nim artykuł.
// Wszystkie artykuły są w HTML, filtr tylko je ukrywa.
export function ListaArtykulow({ artykuly }: { artykuly: PozycjaListy[] }) {
  const tematy = [...new Set(artykuly.map((a) => a.temat))];
  const ile = (temat: string) => artykuly.filter((a) => a.temat === temat).length;

  return (
    <Wybor start="0" className="contents">
      <p aria-live="polite" data-opisany className="sr-only" />
      <div role="group" aria-label="Temat artykułów" className="blog-filtry">
        {["Wszystkie", ...tematy].map((t, i) => (
          <button key={t} type="button" {...wybor.opcja(`${i}`)} data-opis={i ? `Temat ${t}, liczba artykułów: ${ile(t)}` : ""}>
            {t}
          </button>
        ))}
      </div>
      <ul data-bez-pojaw className="mt-6 border-b border-linia-2 lg:mt-10">
        {artykuly.map((a) => (
          <li key={a.slug} {...wybor.dla(`0 ${tematy.indexOf(a.temat) + 1}`)} className="tylko-wybrane border-t border-linia-2">
            <article className="blog-wiersz">
              <div className="blog-wiersz-zdjecie">
                <Image
                  src={a.zdjecie}
                  alt={a.alt}
                  sizes="(min-width: 1280px) 446px, (min-width: 1024px) 36vw, (min-width: 640px) 37vw, 160px"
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
    </Wybor>
  );
}
