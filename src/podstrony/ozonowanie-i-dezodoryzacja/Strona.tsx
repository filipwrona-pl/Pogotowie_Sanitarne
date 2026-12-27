import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import salon from "@/zdjecia/dezynfekcja-mieszkania.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { Cytat, MiastaGrupy, OpiniaHero, WiecejOUsludze } from "../CzesciGrup";
import { ozonowanieIDezodoryzacja as p } from "./dane";
import { cytat, miasta, opiniaNaStart, wiecej } from "./tresc";
import { DzienZabiegu } from "./DzienZabiegu";
import { SkadZapach } from "./SkadZapach";
import s from "./style.module.css";

const nieRob = [
  {
    co: "Domowy ozonator bez wietrzenia",
    dlaczego:
      "Ozon podrażnia gardło i płuca, a u chorych na astmę może nasilić objawy. Nie włączaj urządzenia, gdy w domu są ludzie albo zwierzęta.",
  },
  {
    co: "Zamalowanie ściany",
    dlaczego: "Osad z papierosów i sadza zostają pod farbą, a zapach z czasem przez nią przechodzi. Ścianę trzeba najpierw umyć.",
  },
  {
    co: "Odświeżacz powietrza",
    dlaczego: "Dokłada drugi zapach, a pierwszy dalej siedzi w wykładzinie albo kanapie.",
  },
];

export function OzonowanieIDezodoryzacja() {
  return (
    <>
      <noscript>
        <style>{`.${s.panel}{visibility:visible!important;opacity:1!important;grid-area:auto!important;margin-bottom:32px}`}</style>
      </noscript>

      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="overflow-clip rounded-2xl">
          <div className={`wrap hero-foto hero-foto-jasne [--foto-bok:20px] [--pod-zdjeciem:512px] ${s.hero}`}>
            <div className="pt-2 pb-8 sm:pt-8 lg:self-center lg:py-12">
              <Okruszki slug="ozonowanie-i-dezodoryzacja" nazwa={p.nazwa} className="text-sm text-tekst-2 sm:text-base" />
              <h1
                id="h1"
                className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-3 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
              >
                {bezSierot(p.h1)}
              </h1>
              <p className="mt-4 max-w-[500px] sm:text-lg text-tekst-2 sm:mt-6">
                {bezSierot(
                  "Ozonowanie mieszkania pomaga na zapach dymu, spalenizny i zwierząt, gdy jego źródła już nie ma. Dlatego najpierw sprzątamy.",
                )}
              </p>
              <KontaktHero className="mt-5 sm:mt-8" />
              <OpiniaHero o={opiniaNaStart} className="mt-5 max-w-[525px] border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
            </div>
            <Image
              src={salon}
              alt="Pracownik w kombinezonie i masce rozpyla środek w salonie z jasnymi kanapami"
              placeholder="blur"
              preload
              sizes="(min-width: 1280px) 618px, (min-width: 1024px) 49vw, 102vw"
              className={`hero-foto-obraz max-sm:object-[25%_18%]! ${s.salon}`}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="zrodla-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="overflow-clip rounded-2xl bg-zielony-ciemny py-12 text-white [--obwodka:#fff] sm:py-20">
          <div className="wrap">
            <h2 id="zrodla-h2" className="naglowek-sekcji">
              Skąd ten zapach?
            </h2>
            <p className="mt-3 text-lg text-na-zielonym sm:mt-4">Wybierz to, co najbardziej przypomina Twoje mieszkanie.</p>
          </div>
          <SkadZapach />
        </div>
      </section>

      <section aria-labelledby="kolejnosc-h2" className="jasna wrap grid gap-6 py-11 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div>
          <h2 id="kolejnosc-h2" className="naglowek-sekcji">
            {bezSierot("Dlaczego ozonujemy dopiero po sprzątaniu")}
          </h2>
          <Cytat o={cytat} className="mt-8 max-lg:hidden lg:mt-12" />
        </div>
        <div className={`linki-tekst grid gap-5 text-lg`}>
          <p>
            {bezSierot(
              "Ozon reaguje z zapachem w powietrzu i na powierzchniach, do których dotrze. Nie wejdzie do środka materaca ani pod panele. Jeśli tam zostanie źródło, zapach wróci.",
            )}
          </p>
          <p>
            {zeZnacznikami(
              "Ozonujemy mieszkania, pojedyncze pomieszczenia i całe budynki. Jeśli za sprzątanie ma zapłacić polisa, przeczytaj też o [sprzątaniu z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
            )}
          </p>
          <p>
            {bezSierot(
              "Zakres sprzątania i cena zależą od metrażu, od tego, co się w mieszkaniu wydarzyło, i od tego, jak długo już czuć zapach.",
            )}
          </p>
          <Cytat o={cytat} className="mt-3 lg:hidden" />
        </div>
      </section>

      <WiecejOUsludze {...wiecej} />

      <section aria-labelledby="dzien-h2" className="jasna pt-11 sm:pt-20 lg:pt-28">
        <h2 id="dzien-h2" className="naglowek-sekcji wrap">
          Mieszkanie w&nbsp;dniu ozonowania
        </h2>
        <DzienZabiegu />
      </section>

      <section aria-labelledby="nierob-h2" className="px-3 pt-14 sm:px-4 sm:pt-20 lg:pt-28">
        <div className="rounded-2xl bg-czern py-11 text-white sm:py-20 lg:py-24">
          <div className="wrap">
            <h2 id="nierob-h2" className="naglowek-sekcji">
              Te sposoby zwykle zawodzą
            </h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-3 lg:mt-14 lg:gap-12">
              {nieRob.map((x) => (
                <li key={x.co} className="border-t border-linia-czarna pt-5">
                  <h3 className="text-[22px] leading-tight lg:min-h-[2.4em] lg:text-[28px]">{bezSierot(x.co)}</h3>
                  <p className="mt-3 text-lg text-na-czarnym">{bezSierot(x.dlaczego)}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} />
    </>
  );
}
