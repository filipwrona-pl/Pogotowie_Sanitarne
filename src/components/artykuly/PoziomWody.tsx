import Image from "@/components/Zdjecie";
import type { Artykul } from "@/artykuly/typy";
import { bezSierot } from "@/lib/tekst";
import osuszacz from "@/zdjecia/osuszacz-w-piwnicy.jpg";
import { KontaktHero } from "../KontaktHero";
import { Bloki, Okruszki, Podpis, podziel, rozdzial, Tytul, ZeSpisem } from "./Czesci";
import { TestWody } from "./TestWody";

// Pod tytułem test na całą szerokość, niżej kolumna do czytania ze spisem treści po prawej.
export function PoziomWody({ a }: { a: Artykul }) {
  const prad = rozdzial(a, "prad-i-woda");
  const jaka = rozdzial(a, "jaka-woda");
  const wietrzyc = rozdzial(a, "kiedy-wietrzyc");
  const osuszac = rozdzial(a, "kiedy-osuszac");
  const sucho = rozdzial(a, "czy-juz-sucho");
  const wyrzuc = rozdzial(a, "przed-wyrzuceniem");

  return (
    <article data-bez-pojaw>
      <header className="wrap pt-6 sm:pt-10 lg:pt-12">
        <Okruszki a={a} />
        <h1 className="mt-2 max-w-[1080px] text-[36px] leading-[1.05] sm:text-[44px] xl:text-[64px]">{bezSierot(a.tytul)}</h1>
        <div className="mt-5 lg:mt-7 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-16">
          <p className="max-w-[640px] text-lg text-tekst-2">{bezSierot(a.skrot)}</p>
          <div className="lg:justify-self-end">
            <KontaktHero sprawa={a.podTelefonem} className="max-lg:mt-7" />
            <Podpis a={a} className="mt-4 text-tekst-2" />
          </div>
        </div>
        <p className="mt-8 rounded-xl bg-czern p-5 text-lg leading-snug text-white sm:px-8 sm:py-6 lg:mt-10">
          <strong className="font-semibold">Woda sięga gniazdek? Nie wchodź.</strong> Wyłącz prąd, jeśli skrzynka jest
          w&nbsp;suchym miejscu, albo zadzwoń pod{" "}
          <a href="tel:991" className="py-2.5 font-semibold underline underline-offset-4">
            991
          </a>
          .
        </p>
        <TestWody />
      </header>

      <ZeSpisem a={a} zPrawej>
        <section aria-labelledby={prad.id}>
          <Tytul r={prad} />
          <Bloki bloki={prad.bloki} />
        </section>

        <section aria-labelledby={jaka.id}>
          <Tytul r={jaka} />
          <ol className="stopnie">
            {podziel(jaka).karty.map((k) => (
              <li key={k.tytul}>
                <h3 className="text-[22px] leading-tight">{bezSierot(k.tytul)}</h3>
                <p>{bezSierot(k.tekst)}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className="wybory">
          <section aria-labelledby={wietrzyc.id} className="wybor border border-linia-2 bg-karta">
            <Tytul r={wietrzyc} />
            <Bloki bloki={wietrzyc.bloki} />
          </section>
          <section aria-labelledby={osuszac.id} className="blog-tresc-ciemna wybor bg-zielony-ciemny text-white">
            <Tytul r={osuszac} />
            <Bloki bloki={osuszac.bloki} />
          </section>
        </div>

        <section aria-labelledby={sucho.id}>
          <Tytul r={sucho} />
          <Bloki bloki={sucho.bloki} />
          <Image
            src={osuszacz}
            alt="Żółto-czarny osuszacz powietrza pracuje w betonowej piwnicy"
            sizes="(min-width: 1280px) 854px, (min-width: 1024px) 68vw, 95vw"
            placeholder="blur"
            className="mt-8 aspect-[4/3] w-full rounded-xl object-cover object-[50%_30%]"
          />
        </section>

        <section aria-labelledby={wyrzuc.id}>
          <Tytul r={wyrzuc} />
          <Bloki bloki={wyrzuc.bloki} />
        </section>
      </ZeSpisem>
    </article>
  );
}
