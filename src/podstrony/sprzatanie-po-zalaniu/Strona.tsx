import Image from "@/components/Zdjecie";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import osuszacz from "@/zdjecia/osuszacz-w-piwnicy.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, WiecejOUsludze } from "../CzesciGrup";
import { ZdjecieEtap } from "../ZdjecieEtap";
import { sprzataniePoZalaniu as p } from "./dane";
import { miasta, opiniaNaStart, prace, wiecej } from "./tresc";
import piwnicaPaleta from "./piwnica-paleta.jpg";
import piwnicaSucha from "./piwnica-sucha.jpg";
import piwnicaWoda from "./piwnica-woda.jpg";
import pokoj from "./zalany-pokoj.jpg";
import piwnicaPo from "@/zdjecia/zalana-piwnica-po.jpg";
import piwnicaPrzed from "@/zdjecia/zalana-piwnica-przed.jpg";
import { Przekroj } from "./Przekroj";
import s from "./style.module.css";

export function SprzataniePoZalaniu() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className={s.hero}>
        <div className="wrap hero-foto hero-foto-jasne [--pod-zdjeciem:496px] grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:items-center lg:gap-16">
          <div>
            <Okruszki slug="sprzatanie-po-zalaniu" nazwa={p.nazwa} className="text-tekst-2" />
            <h1 id="h1" className="mt-2 text-[clamp(36px,10.3vw,46px)] leading-[1.04] sm:mt-3 sm:text-[52px] lg:text-[44px] xl:text-[64px]">
              Sprzątanie <span className="whitespace-nowrap">po&nbsp;zalaniu</span> mieszkania i&nbsp;piwnicy
            </h1>
            <p className="mt-4 leading-[1.45] text-tekst-2 sm:mt-5 sm:max-w-[30ch] sm:text-[22px]">
              {bezSierot("Zbieramy wodę i szlam, sprzątamy i dezynfekujemy, także po wybiciu kanalizacji.")}
            </p>
            <KontaktHero className="mt-6 lg:mt-8" />
            <OpiniaHero o={opiniaNaStart} className="mt-5 max-w-[500px] border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
          </div>
          <Image
            src={pokoj}
            alt="Zalany pokój: brązowa woda stoi na całej podłodze, przy drzwiach komoda, ławka i wiadro"
            placeholder="blur"
            preload
            sizes="(min-width: 1280px) 612px, (min-width: 1024px) 48vw, (min-width: 768px) 94vw, 95vw"
            className={`hero-foto-obraz ${s.zdjecie}`}
          />
        </div>
      </section>

      <section aria-labelledby="zakres-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl wyspa-zielen">
        <div className="wrap grid gap-10 py-11 sm:py-20 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start lg:gap-20 lg:py-28">
          <div>
            <h2 id="zakres-h2" className="naglowek-sekcji">
              Jak sprzątamy po&nbsp;zalaniu
            </h2>
            <p className="mt-4 max-w-[34em] text-lg text-tekst-2 sm:mt-5">
              {bezSierot("Wszystkie te prace możesz zlecić Pogotowiu Sanitarnemu w jednej rozmowie.")}
            </p>
            <ul className="mt-6 border-b border-linia-2 lg:mt-10">
              {prace.map(({ nazwa, opis, slug }) => (
                <li key={nazwa} className="border-t border-linia-2 py-3 sm:py-4">
                  <h3 className="text-[22px] leading-tight lg:text-[28px]">
                    {slug ? (
                      <Link href={`/${slug}`} className="group flex items-center justify-between gap-4">
                        <span className="podkreslenie">{bezSierot(nazwa)}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 lg:size-6"
                        />
                      </Link>
                    ) : (
                      bezSierot(nazwa)
                    )}
                  </h3>
                  <p className="mt-1 text-tekst-2">{bezSierot(opis)}</p>
                </li>
              ))}
            </ul>
          </div>
          <figure>
            <Image
              src={osuszacz}
              alt="Żółto-czarny osuszacz powietrza stoi w betonowej piwnicy pod rurami"
              placeholder="blur"
              sizes="(min-width: 1024px) 411px, 91vw"
              className="aspect-[5/4] w-full rounded-xl object-cover sm:aspect-[4/3] lg:aspect-[3/4]"
            />
            <figcaption className="mt-3 text-tekst-2">Nasz osuszacz w piwnicy</figcaption>
          </figure>
        </div>
        </div>
      </section>

      <section aria-labelledby="piwnica-h2" className="jasna wrap py-11 sm:py-20 lg:py-28">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="piwnica-h2" className="naglowek-sekcji">
            {bezSierot("Piwnica przed sprzątaniem i po nim")}
          </h2>
          <p className="max-w-[34em] text-lg text-tekst-2">
            {bezSierot("Zebraliśmy wodę z podłogi, a lodówkę, kartony i mokre rzeczy wynieśliśmy.")}
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-12">
          <ZdjecieEtap
            src={piwnicaPrzed}
            alt="Zalana piwnica z lodówką, kartonami i workami na mokrej podłodze"
            etap="przed"
            jakosc={95}
            sizes="(min-width: 1240px) 580px, 50vw"
          />
          <ZdjecieEtap
            src={piwnicaPo}
            alt="Ta sama piwnica pusta, bez stojącej wody"
            etap="po"
            jakosc={95}
            sizes="(min-width: 1240px) 580px, 50vw"
          />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3 sm:mt-5 sm:gap-5">
          <ZdjecieEtap
            src={piwnicaPaleta}
            alt="Inne miejsce w tej samej piwnicy, w brązowej wodzie leży drewniana paleta"
            etap="przed"
            jakosc={95}
            sizes="(min-width: 1240px) 380px, 32vw"
          />
          <ZdjecieEtap
            src={piwnicaWoda}
            alt="Mętna woda na podłodze piwnicy przy kamiennej ścianie"
            etap="przed"
            jakosc={95}
            sizes="(min-width: 1240px) 380px, 32vw"
          />
          <ZdjecieEtap
            src={piwnicaSucha}
            alt="Ta sama piwnica bez wody, widać betonową podłogę i ceglaną ścianę"
            etap="po"
            jakosc={95}
            sizes="(min-width: 1240px) 380px, 32vw"
          />
        </div>
      </section>

      <WiecejOUsludze {...wiecej} className="pb-3 sm:pb-4" />

      <section aria-labelledby="droga-h2" className="px-3 sm:px-4">
        <div className={`overflow-clip rounded-2xl bg-zielony-ciemny pt-14 text-white sm:pt-20 ${s.wyspa}`}>
          <div className="wrap">
            <h2 id="droga-h2" className="naglowek-sekcji">
              {bezSierot("Co zrobić, gdy woda zalewa mieszkanie?")}
            </h2>
            <p className="mt-4 max-w-[46ch] text-[18px] text-na-zielonym">
              {bezSierot("Wybierz, skąd leci woda, a zobaczysz, co zamknąć, zanim przyjedziemy.")}
            </p>
            <Przekroj />
            <p className="linki-tekst max-w-[680px] pb-12 text-na-zielonym sm:pb-16 [&_a]:text-white! [&_strong]:text-white">
              {zeZnacznikami(
                "**Woda sięga kontaktów albo kabli?** Nie wchodź, dopóki prąd nie jest odcięty. Gdy ktoś jest ranny albo czuć gaz, dzwoń pod 112. Nie wiesz, czy wystarczy wietrzyć? Zrób [krótki test](/blog/zalane-mieszkanie-wietrzyc-czy-osuszac).",
              )}
            </p>
            <noscript>
              <style>{`.${s.opis}{grid-area:auto!important;visibility:visible!important;opacity:1!important}`}</style>
            </noscript>
          </div>
        </div>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} />
    </>
  );
}
