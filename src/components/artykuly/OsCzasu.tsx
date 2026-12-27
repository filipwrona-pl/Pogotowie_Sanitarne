import Image from "@/components/Zdjecie";
import type { Artykul } from "@/artykuly/typy";
import { bezSierot } from "@/lib/tekst";
import { KontaktHero } from "../KontaktHero";
import { Bloki, Okruszki, Podpis, Tytul, zeZnacznikami } from "./Czesci";

// Spokojny układ według czasu: po lewej moment, po prawej to, co wtedy zrobić.
export function OsCzasu({ a }: { a: Artykul }) {
  const [pierwszy, ...dalsze] = a.rozdzialy;

  return (
    <article data-bez-pojaw>
      <header className="wrap pt-6 sm:pt-10 lg:pt-12">
        <Okruszki a={a} />
        <h1 className="mt-2 max-w-[1080px] text-[36px] leading-[1.02] sm:text-[56px] xl:text-[84px]">{bezSierot(a.tytul)}</h1>
        <div className="mt-6 lg:mt-9 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
          <Podpis a={a} className="text-tekst-2 max-lg:hidden" />
          <div>
            <p className="os-wstep max-w-[600px] text-lg leading-relaxed text-tekst-2 sm:text-[22px]">{zeZnacznikami(a.skrot)}</p>
            <KontaktHero sprawa={a.podTelefonem} className="mt-7" />
            <Podpis a={a} className="mt-5 text-tekst-2 lg:hidden" />
          </div>
        </div>
        <Image
          src={a.zdjecie}
          alt={a.alt}
          sizes="(min-width: 1280px) 1208px, 100vw"
          placeholder="blur"
          preload
          className="mt-8 aspect-[16/10] w-full rounded-xl object-cover lg:mt-14 lg:aspect-[2/1]"
          style={{ objectPosition: a.kadr }}
        />
      </header>

      <section aria-labelledby={pierwszy.id} className="px-3 pt-3 sm:px-4 lg:pt-4">
        <div className="rounded-2xl bg-zielony-ciemny py-10 text-white sm:py-16 lg:py-20">
          <div className="wrap grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
            <div>
              <p className="os-kiedy text-na-zielonym">{pierwszy.kiedy}</p>
              <a href="tel:112" aria-label="Zadzwoń pod 112" className="os-112 liczby">
                112
              </a>
            </div>
            <div className="blog-tresc blog-tresc-ciemna max-w-[600px]">
              <Tytul r={pierwszy} />
              <Bloki bloki={pierwszy.bloki} />
            </div>
          </div>
        </div>
      </section>

      <div className="wrap pt-6 pb-14 sm:pb-20 lg:pt-10 lg:pb-28">
        {dalsze.map((r) => {
          const zdjecie = r.bloki.find((b) => b.typ === "zdjecie");
          return (
            <section key={r.id} aria-labelledby={r.id} className="os-rozdzial">
              <div>
                <p className="os-kiedy text-zielony-ciemny lg:sticky lg:top-28">{bezSierot(r.kiedy ?? "")}</p>
              </div>
              <div className="blog-tresc max-w-[600px]">
                <Tytul r={r} />
                {zdjecie && <Bloki bloki={[zdjecie]} />}
                <Bloki bloki={r.bloki.filter((b) => b !== zdjecie)} />
              </div>
            </section>
          );
        })}
      </div>
    </article>
  );
}
