import Image from "next/image";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import salon from "@/zdjecia/dezynfekcja-mieszkania.jpg";
import { KontaktHero, Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, OpinieGrupy, WiecejOUsludze } from "../CzesciGrup";
import { ozonowanieIDezodoryzacja as p } from "./dane";
import { miasta, opinie, opiniaNaStart, wiecej } from "./tresc";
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
        <div className="overflow-hidden rounded-2xl bg-mieta-tlo">
          <div className={`wrap ${s.hero}`}>
            <div className="pt-4 pb-8 sm:pt-8 lg:self-center lg:py-12">
              <Okruszki slug="ozonowanie-i-dezodoryzacja" nazwa={p.nazwa} className="text-sm text-tekst-2 sm:text-base" />
              <h1
                id="h1"
                className="mt-1 text-[36px] leading-[1.06] sm:mt-3 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
              >
                {bezSierot(p.h1)}
              </h1>
              <p className="mt-4 max-w-[500px] text-lg text-tekst-2 sm:mt-6">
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
              sizes="(min-width: 1024px) 960px, 92vw"
              className={s.salon}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="zrodla-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="overflow-hidden rounded-2xl bg-zielony-ciemny py-12 text-white [--obwodka:#fff] sm:py-20">
          <div className="wrap">
            <h2 id="zrodla-h2" className="naglowek-sekcji">
              Skąd ten zapach?
            </h2>
            <p className="mt-3 text-lg text-mieta-tekst sm:mt-4">Wybierz to, co najbardziej przypomina Twoje mieszkanie.</p>
          </div>
          <SkadZapach />
        </div>
      </section>

      <section aria-label="Kolejność prac" className="wrap py-16 sm:py-24 lg:py-32">
        <p className={s.haslo}>
          <span>Najpierw sprzątanie,</span>
          <span>potem ozon.</span>
        </p>
        <div className={`${s.tekst} mt-8 grid gap-5 text-lg sm:mt-12 lg:ml-auto lg:w-1/2`}>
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
              "Gdy zadzwonisz, powiedz, co czuć i od kiedy, ile metrów ma mieszkanie i co się w nim wydarzyło. Od tego zależy zakres sprzątania i cena.",
            )}
          </p>
        </div>
      </section>

      <OpinieGrupy {...opinie} />

      <section aria-labelledby="dzien-h2" className="pt-14 sm:pt-20 lg:pt-28">
        <h2 id="dzien-h2" className="naglowek-sekcji wrap">
          Mieszkanie w&nbsp;dniu ozonowania
        </h2>
        <DzienZabiegu />
      </section>

      <section aria-labelledby="nierob-h2" className="wrap py-16 sm:py-24 lg:py-32">
        <h2 id="nierob-h2" className="naglowek-sekcji">
          Te sposoby zwykle zawodzą
        </h2>
        <ul className="mt-8 grid gap-8 sm:mt-12 lg:gap-14">
          {nieRob.map((x) => (
            <li key={x.co} className={s.schodek}>
              <h3 className="text-[28px] leading-[1.1] sm:text-[36px]">{bezSierot(x.co)}</h3>
              <p className="mt-2 max-w-[560px] text-tekst-2 sm:mt-3 sm:text-lg">{bezSierot(x.dlaczego)}</p>
            </li>
          ))}
        </ul>
      </section>

      <WiecejOUsludze {...wiecej} />

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} />
    </>
  );
}
