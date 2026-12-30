import Image from "@/components/Zdjecie";
import { ArrowRight } from "lucide-react";
import { artykuly, dataSlownie } from "@/artykuly";
import { firma, pytaniaBlog } from "@/lib/dane";
import { Okruszki } from "@/podstrony/Czesci";
import { bezSierot } from "@/lib/tekst";
import pracownik from "@/zdjecia/pracownik-z-opryskiwaczem.jpg";
import { Kontakt } from "./Kontakt";
import { LinkiLokalne } from "./LinkiLokalne";
import { ListaArtykulow } from "./ListaArtykulow";
import { OcenaFixly } from "./OcenaFixly";
import { PrzyciskOdslon } from "./PrzyciskOdslon";
import { ListaPytan } from "./Pytania";

export function Blog() {
  const najnowszy = artykuly[0];
  return (
    <>
      {/* Ciemnozielony panel i zdjęcie obok, na dole panelu najnowszy artykuł */}
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="blog-gora">
          <div className="blog-gora-tekst">
            <div>
              <Okruszki nazwa="Blog" className="mb-2 text-na-zielonym sm:mb-4" />
              <h1 id="h1" className="text-[40px] leading-[1.03] sm:text-[52px] xl:text-[64px]">
                Poradnik: co&nbsp;robić po&nbsp;zgonie, zalaniu i&nbsp;pożarze
              </h1>
              <p className="mt-4 max-w-[500px] sm:text-lg text-na-zielonym sm:mt-5">
                Kogo wezwać, czego nie ruszać, kiedy wystarczy wietrzenie i&nbsp;jak zgłosić szkodę
                ubezpieczycielowi.
              </p>
              <div data-hero-kontakt className="mt-6 sm:mt-8">
                <PrzyciskOdslon href={firma.telefonHref} className="w-full sm:w-auto">
                  Zadzwoń: <span className="liczby">{firma.telefon}</span>
                </PrzyciskOdslon>
              </div>
              <p className="mt-3 text-base text-na-zielonym">{firma.godziny}.</p>
              <OcenaFixly className="text-base text-na-zielonym" />
            </div>
            <a href={`/blog/${najnowszy.slug}`} className="blog-najnowszy group">
              <span className="text-na-zielonym">Najnowszy artykuł</span>
              <span className="mt-1 flex items-end justify-between gap-6">
                <span className="font-display text-[22px] leading-tight font-extrabold sm:text-[28px]">
                  {bezSierot(najnowszy.tytul)}
                </span>
                <ArrowRight aria-hidden="true" className="strzalka mb-1 size-6 shrink-0" />
              </span>
            </a>
          </div>
          <div className="blog-gora-zdjecie">
            <Image
              src={pracownik}
              alt="Pracownik Pogotowia Sanitarnego idzie korytarzem z opryskiwaczem w ręku"
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              preload
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="artykuly-h2" className="jasna py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 id="artykuly-h2" className="naglowek-sekcji mb-6 lg:mb-8">
            Wszystkie artykuły
          </h2>
          <ListaArtykulow
            artykuly={artykuly.map((a) => ({
              slug: a.slug,
              tytul: bezSierot(a.tytul),
              wstep: bezSierot(a.wstep),
              temat: a.temat,
              data: a.data,
              dataSlownie: dataSlownie(a.data),
              zdjecie: a.zdjecie,
              alt: a.alt,
              kadr: a.kadr,
            }))}
          />
        </div>
      </section>

      <section aria-labelledby="pytania-h2" className="jasna wrap">
        <div className="grid pb-14 sm:pb-20 lg:pb-28 gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 id="pytania-h2" className="naglowek-sekcji">
            Krótkie odpowiedzi
          </h2>
          <div>
            <ListaPytan lista={pytaniaBlog} />
            <LinkiLokalne className="mt-8 text-lg text-zielony-ciemny lg:mt-10" />
          </div>
        </div>
      </section>

      <div className="pt-3 sm:pt-4">
        <Kontakt />
      </div>
    </>
  );
}
