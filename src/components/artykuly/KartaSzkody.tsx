import Image from "@/components/Zdjecie";
import type { Artykul } from "@/artykuly/typy";
import { bezSierot } from "@/lib/tekst";
import { KontaktHero } from "../KontaktHero";
import { Bloki, Okruszki, Podpis, podziel, rozdzial, Tytul, ZeSpisem } from "./Czesci";
import { KopiujPytania } from "./KopiujPytania";
import { ListaKrokow } from "./ListaKrokow";

// Karta do odhaczenia, a niżej kolumna do czytania z tabelą, zdjęciami, pytaniami i terminami.
export function KartaSzkody({ a }: { a: Artykul }) {
  const ogranicz = rozdzial(a, "ogranicz-szkode");
  const kroki = rozdzial(a, "krok-po-kroku");
  const zdjecia = rozdzial(a, "zdjecia");
  const zgloszenie = rozdzial(a, "zgloszenie");
  const polisa = rozdzial(a, "co-obejmuje-polisa");
  const terminy = rozdzial(a, "terminy-i-odmowa");
  const firma = rozdzial(a, "kiedy-sprzatac");
  const ujecia = podziel(zdjecia);
  const dni = podziel(terminy);
  const pytania = zgloszenie.bloki.flatMap((b) => (b.typ === "lista" ? b.punkty : []));
  const [wstep, ...reszta] = zgloszenie.bloki.filter((b) => b.typ !== "lista");

  return (
    <article data-bez-pojaw>
      <header className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="pt-5 pb-5 sm:pt-10 sm:pb-12 lg:pt-14 lg:pb-16">
          <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)] xl:grid-cols-[minmax(0,8fr)_minmax(0,6fr)] lg:items-center lg:gap-16">
            <div>
              <Okruszki a={a} />
              <h1 className="mt-2 text-[36px] leading-[1.05] sm:text-[44px] xl:text-[64px]">{bezSierot(a.tytul)}</h1>
              <p className="mt-5 max-w-[560px] text-lg text-tekst-2">{bezSierot(a.skrot)}</p>
              <KontaktHero sprawa={a.podTelefonem} className="mt-7" />
              <Podpis a={a} className="mt-5 text-tekst-2" />
            </div>
            <ListaKrokow />
          </div>
        </div>
      </header>

      <ZeSpisem a={a}>
        {[ogranicz, kroki].map((r) => (
          <section key={r.id} aria-labelledby={r.id}>
            <Tytul r={r} />
            <Bloki bloki={r.bloki} />
          </section>
        ))}

        <section aria-labelledby={zdjecia.id}>
          <Tytul r={zdjecia} />
          <div className="ujecia mt-6 sm:grid-cols-2 sm:gap-x-10 lg:mt-8">
            {ujecia.karty.map((k) => (
              <div key={k.tytul}>
                <h3 className="text-[22px] leading-tight">{bezSierot(k.tytul)}</h3>
                <p>{bezSierot(k.tekst)}</p>
              </div>
            ))}
          </div>
          <div className="ujecia-po max-w-[600px]">
            <Bloki bloki={ujecia.po} />
          </div>
        </section>

        <section aria-labelledby={zgloszenie.id} className="art-panel blog-tresc-ciemna">
          <Tytul r={zgloszenie} />
          <Bloki bloki={[wstep]} />
          <ul className="rozmowa">
            {pytania.map((p) => (
              <li key={p}>{bezSierot(p)}</li>
            ))}
          </ul>
          <KopiujPytania pytania={pytania} />
          <Bloki bloki={reszta} />
        </section>

        <section aria-labelledby={polisa.id}>
          <Tytul r={polisa} />
          <Bloki bloki={polisa.bloki} />
        </section>

        <section aria-labelledby={terminy.id}>
          <Tytul r={terminy} />
          <dl className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-10 lg:mt-8">
            {dni.karty.map((k) => (
              <div key={k.tytul} className="border-t-2 border-czern pt-4">
                <dt className="liczby font-display text-[56px] leading-none font-extrabold tracking-tight sm:text-[72px] lg:text-[88px]">
                  {k.tytul}
                </dt>
                <dd className="mt-3">{bezSierot(k.tekst)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <Bloki bloki={dni.po} />
          </div>
        </section>

        <section aria-labelledby={firma.id}>
          <Tytul r={firma} />
          <Bloki bloki={firma.bloki} />
          <Image
            src={a.zdjecie}
            alt={a.alt}
            sizes="(min-width: 1280px) 854px, (min-width: 1024px) 68vw, 95vw"
            placeholder="blur"
            className="mt-8 aspect-[3/2] w-full rounded-xl object-cover"
            style={{ objectPosition: a.kadr }}
          />
        </section>
      </ZeSpisem>
    </article>
  );
}
