import Image from "@/components/Zdjecie";
import type { Artykul } from "@/artykuly/typy";
import { bezSierot } from "@/lib/tekst";
import { KontaktHero } from "../KontaktHero";
import { Bloki, Okruszki, Podpis, podziel, rozdzial, Tytul } from "./Czesci";

// Czarna góra ze zdjęciem, niżej jedna kolumna; kroki czyszczenia sadzy na ciemnozielonej wyspie.
export function Sadza({ a }: { a: Artykul }) {
  const wejscie = rozdzial(a, "kiedy-wejsc");
  const zdjecia = rozdzial(a, "zdjecia-i-zaswiadczenie");
  const sadza = rozdzial(a, "sadza");
  const rzeczy = rozdzial(a, "co-wyrzucic");
  const woda = rozdzial(a, "woda-po-gaszeniu");
  const zapach = rozdzial(a, "zapach");
  const firma = rozdzial(a, "kiedy-po-firme");
  const kroki = podziel(sadza);
  const sortowanie = podziel(rzeczy);

  return (
    <article data-bez-pojaw>
      <header className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="rounded-2xl bg-czern pt-5 pb-5 text-white sm:py-10 lg:py-14">
          <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
            <div>
              <Okruszki a={a} ciemne />
              <h1 className="mt-3 text-[36px] leading-[1.03] sm:text-[52px] xl:text-[64px]">{bezSierot(a.tytul)}</h1>
              <p className="mt-6 max-w-[600px] text-lg leading-relaxed text-na-czarnym">{bezSierot(a.skrot)}</p>
              <KontaktHero sprawa={a.podTelefonem} ciemne className="mt-7" />
              <Podpis a={a} className="mt-5 text-na-czarnym" />
            </div>
            <Image
              src={a.zdjecie}
              alt={a.alt}
              sizes="(min-width: 1280px) 1032px, (min-width: 1024px) 81vw, 116vw"
              placeholder="blur"
              preload
              className="aspect-square w-full rounded-xl object-cover object-[62%_50%] lg:aspect-[4/5]"
            />
          </div>
        </div>
      </header>

      <section aria-labelledby={wejscie.id} className="sadza-pas">
        <div className="sadza-kolumna blog-tresc">
          <Tytul r={wejscie} />
          <Bloki bloki={wejscie.bloki} />
        </div>
      </section>

      <section aria-labelledby={zdjecia.id} className="sadza-pas">
        <div className="sadza-kolumna blog-tresc">
          <Tytul r={zdjecia} />
          <Bloki bloki={zdjecia.bloki} />
        </div>
      </section>

      <section aria-labelledby={sadza.id} className="sadza-pas sadza-wyspa">
        <div className="sadza-kolumna blog-tresc blog-tresc-ciemna">
          <Tytul r={sadza} />
          <Bloki bloki={kroki.przed} />
          <ol className="sadza-kroki">
            {kroki.karty.map((k, i) => (
              <li key={k.tytul}>
                <span aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{k.tytul}</h3>
                  <p>{bezSierot(k.tekst)}</p>
                </div>
              </li>
            ))}
          </ol>
          <Bloki bloki={kroki.po} />
        </div>
      </section>

      <section aria-labelledby={rzeczy.id} className="sadza-pas sadza-rzeczy">
        <div className="sadza-kolumna blog-tresc">
          <Tytul r={rzeczy} />
          <Bloki bloki={sortowanie.przed} />
          <div className="mt-6 divide-y divide-linia-2 lg:mt-8">
            {sortowanie.karty.map((k) => (
              <div key={k.tytul} className="py-5 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8 lg:py-7">
                <h3 className="text-[22px] leading-tight lg:text-[28px]">{bezSierot(k.tytul)}</h3>
                <p className="max-lg:mt-2! lg:mt-0!">{bezSierot(k.tekst)}</p>
              </div>
            ))}
          </div>
          <Bloki bloki={sortowanie.po} />
        </div>
      </section>

      <div className="sadza-pas sadza-linia">
        <div className="sadza-kolumna blog-tresc">
          {[woda, zapach].map((r) => (
            <section key={r.id} aria-labelledby={r.id}>
              <Tytul r={r} />
              <Bloki bloki={r.bloki} />
            </section>
          ))}
        </div>
      </div>

      <section aria-labelledby={firma.id} className="sadza-pas">
        <div className="sadza-kolumna blog-tresc">
          <Tytul r={firma} />
          <Bloki bloki={firma.bloki} />
        </div>
      </section>
    </article>
  );
}
