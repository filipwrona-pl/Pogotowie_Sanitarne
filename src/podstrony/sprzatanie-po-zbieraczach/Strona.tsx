import Image from "next/image";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import wywrotka from "@/zdjecia/wywrotka-z-podniesiona-skrzynia.jpg";
import { KontaktHero, Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, OpinieGrupy, WiecejOUsludze } from "../CzesciGrup";
import { sprzataniePoZbieraczach as p } from "./dane";
import { miasta, opinie, opiniaNaStart, wiecej } from "./tresc";
import { Pokoj } from "./Pokoj";
import pokoj from "./pokoj-z-meblosciana.jpg";
import { StosyHero } from "./StosyHero";
import s from "./style.module.css";
import { Ustalenia } from "./Ustalenia";

const DODATKI = [
  {
    widac: "Owady w szafkach i łóżku",
    robimy: "Dołączamy [dezynsekcję](/dezynsekcja). Powiedz o tym przed wynoszeniem, żeby nie roznieść ich po klatce.",
  },
  {
    widac: "Odchody i pogryzione kartony",
    robimy: "To ślady myszy albo szczurów. Wtedy potrzebna jest też [deratyzacja](/deratyzacja).",
  },
  {
    widac: "Zapach, który został w ścianach",
    robimy: "Gdy mycie nie wystarcza, robimy [ozonowanie](/ozonowanie-i-dezodoryzacja), ale dopiero po wyniesieniu rzeczy.",
  },
];

export function SprzataniePoZbieraczach() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className={s.poczatek}>
        <div className="wrap relative z-1">
          <div className="lg:w-[44%] xl:w-[47%]">
            <Okruszki slug="sprzatanie-po-zbieraczach" nazwa={p.nazwa} className="text-tekst-2" />
            <h1 id="h1" className="mt-3 text-[36px] leading-[1.04] sm:text-[52px] lg:mt-5 lg:text-[44px] xl:text-[64px]">
              {bezSierot(p.h1)}
            </h1>
            <p className="mt-4 max-w-[30em] text-[18px] text-tekst-2 lg:mt-6">
              {bezSierot(
                "Sprzątanie po zbieraczach zaczynamy od rozmowy o tym, co ma zostać. Resztę wynosimy, myjemy mieszkanie i usuwamy zapach.",
              )}
            </p>
            <KontaktHero className="mt-6 lg:mt-8" />
            <OpiniaHero o={opiniaNaStart} className="lg:max-w-[440px] mt-5 border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
          </div>
        </div>
        <StosyHero className={s.stosy} />
      </section>

      <section aria-labelledby="pokoj-h2" className="px-3 sm:px-4">
        <div className={`${s.wyspa} overflow-hidden rounded-2xl bg-zielony-ciemny pt-12 pb-10 text-white sm:pt-16 lg:pt-20 lg:pb-14`}>
          <div className="wrap">
            <h2 id="pokoj-h2" className="naglowek-sekcji">
              {bezSierot("Tak opróżniamy zagracony pokój")}
            </h2>
            <Pokoj />
          </div>
        </div>
      </section>

      <section aria-labelledby="ustalenia-h2" className="wrap py-16 sm:py-20 lg:py-28">
        <h2 id="ustalenia-h2" className="naglowek-sekcji max-w-[16em]">
          {bezSierot("Co ustalić, zanim coś wyniesiemy")}
        </h2>
        <Ustalenia />
        <div className="mt-10 grid gap-7 lg:mt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
          <Image
            src={pokoj}
            alt="Pokój z ciemną meblościanką, obok stołu sterta opakowań i worków"
            placeholder="blur"
            sizes="(min-width: 1240px) 650px, (min-width: 1024px) 56vw, 100vw"
            className="aspect-[4/3] w-full rounded-xl object-cover"
          />
          <p className={`${s.linki} text-[18px] text-tekst-2 lg:text-[22px] lg:leading-normal`}>
            {zeZnacznikami(
              "Przez telefon podaj miejscowość, piętro, liczbę pokoi i powiedz, czy da się wejść do środka.",
            )}
          </p>
        </div>
      </section>

      <OpinieGrupy {...opinie} className="pb-3 sm:pb-4" />

      <section aria-labelledby="wlasciciel-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl bg-mieta-tlo py-14 sm:py-20 lg:py-24">
          <div className="wrap">
            <h2 id="wlasciciel-h2" className={s.zgoda}>
              Właściciel musi się zgodzić
            </h2>
            <div className={`${s.linki} mt-8 grid gap-5 text-[18px] sm:grid-cols-2 sm:gap-10 lg:mt-12 lg:ml-[33.4%] lg:gap-16`}>
              <p>
                {bezSierot(
                  "Jeśli ktoś mieszka wśród tych rzeczy, zaczynamy dopiero za jego zgodą. Może być przy pracy, sam wskazać, co zostaje, i zacząć od jednego pokoju.",
                )}
              </p>
              <p>
                {bezSierot(
                  "Dotyczy to też zleceń od rodziny i administratora. Gdy ta osoba potrzebuje wsparcia, zawiadom ośrodek pomocy społecznej. Przy zagrożeniu życia dzwoń pod 112.",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="dodatki-h2" className="wrap grid gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20 lg:py-28">
        <div className="zdjecie-zoom overflow-hidden rounded-xl max-lg:aspect-[4/3] lg:order-2">
          <Image
            src={wywrotka}
            alt="Biała wywrotka z podniesioną skrzynią i włączonymi światłami ostrzegawczymi"
            placeholder="blur"
            sizes="(min-width: 1280px) 780px, (min-width: 1024px) 62vw, 100vw"
            className="-mt-1.5 h-[calc(100%+12px)] w-full object-cover"
          />
        </div>
        <div className={s.linki}>
          <h2 id="dodatki-h2" className="naglowek-sekcji">
            {bezSierot("Gdy samo sprzątanie nie wystarczy")}
          </h2>
          <dl className="mt-8 lg:mt-10">
            {DODATKI.map((d) => (
              <div key={d.widac} className="border-t border-linia-2 py-5">
                <dt className="font-display text-[22px] leading-tight font-extrabold tracking-[-0.02em]">{bezSierot(d.widac)}</dt>
                <dd className="mt-2 text-tekst-2">{zeZnacznikami(d.robimy)}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-linia-2 pt-5 text-tekst-2">
            {zeZnacznikami(
              "Czasem dochodzi do tego coś jeszcze. Mamy osobne opisy sprzątania [po zgonie](/sprzatanie-po-zgonie), [po zalaniu](/sprzatanie-po-zalaniu) i [po pożarze](/sprzatanie-po-pozarze). Jeśli mieszkanie ma polisę, przeczytaj o [sprzątaniu z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
            )}
          </p>
        </div>
      </section>

      <WiecejOUsludze {...wiecej} />

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} />
      <div className="h-14 sm:h-20 lg:h-28" />
    </>
  );
}
