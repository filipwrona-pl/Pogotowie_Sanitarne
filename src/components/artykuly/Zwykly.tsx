import Image from "@/components/Zdjecie";
import type { Artykul } from "@/artykuly/typy";
import { firma } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import { KontaktHero } from "../KontaktHero";
import { PrzyciskOdslon } from "../PrzyciskOdslon";
import { SpisTresci } from "../SpisTresci";
import { Bloki, Okruszki, Podpis } from "./Czesci";

// Układ dla artykułów bez własnego pomysłu: wąska kolumna, obok spis treści i telefon.
export function Zwykly({ a }: { a: Artykul }) {
  return (
    <article>
      <header data-bez-pojaw className="wrap grid gap-8 pt-6 sm:pt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:pt-12">
        <div>
          <Okruszki a={a} />
          <h1 className="mt-2 text-[36px] leading-[1.06] sm:text-[44px] xl:text-[64px]">{bezSierot(a.tytul)}</h1>
          <p className="mt-4 max-w-[560px] text-lg text-tekst-2 sm:mt-5">{bezSierot(a.wstep)}</p>
          <KontaktHero sprawa={a.podTelefonem} className="mt-6 sm:mt-8" />
          <Podpis a={a} className="mt-5 text-tekst-2" />
        </div>
        <Image
          src={a.zdjecie}
          alt={a.alt}
          sizes="(min-width: 1280px) 560px, (min-width: 1024px) 46vw, 100vw"
          placeholder="blur"
          preload
          className="aspect-[16/10] w-full rounded-xl object-cover lg:aspect-[5/4]"
          style={{ objectPosition: a.kadr }}
        />
      </header>

      <div className="wrap grid gap-x-16 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:grid-cols-[minmax(0,720px)_minmax(0,1fr)] lg:pt-20 lg:pb-28">
        <div data-bez-pojaw className="blog-tresc">
          <div className="blog-skrot">
            <h2>Najkrócej</h2>
            <p>{bezSierot(a.skrot)}</p>
          </div>
          {a.rozdzialy.map((r) => (
            <section key={r.id} aria-labelledby={r.id}>
              <h2 id={r.id}>{bezSierot(r.tytul)}</h2>
              <Bloki bloki={r.bloki} />
            </section>
          ))}
        </div>

        <aside data-bez-pojaw aria-label="Spis treści i kontakt" className="max-lg:hidden">
          <div className="blog-obok">
            <SpisTresci rozdzialy={a.rozdzialy.map(({ id, tytul }) => ({ id, tytul }))} />
            <div className="mt-8 border-t border-linia-2 pt-6">
              <p className="mb-4 text-tekst-2">Potrzebujesz pomocy na miejscu? Odbieramy codziennie od 8 do 20.</p>
              <PrzyciskOdslon href={firma.telefonHref}>
                <span className="liczby">{firma.telefon}</span>
              </PrzyciskOdslon>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
