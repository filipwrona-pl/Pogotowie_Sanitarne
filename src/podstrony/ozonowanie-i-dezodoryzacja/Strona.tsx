import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import { bezSierot } from "@/lib/tekst";
import salon from "@/zdjecia/dezynfekcja-mieszkania.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { WiecejOUsludze } from "../CzesciGrup";
import { ozonowanieIDezodoryzacja as p } from "./dane";
import { wiecej } from "./tresc";
import { zrodla } from "./zrodla";
import s from "./style.module.css";

const dzien = [
  {
    kiedy: "Przed zabiegiem",
    tekst:
      "Wynieś rośliny i zabierz zwierzęta, jedzenie, leki i dokumenty. Powiedz nam o obrazach i przedmiotach z gumy, bo ozon może je uszkodzić.",
  },
  {
    kiedy: "W trakcie",
    tekst: "Okna i drzwi są zamknięte, a w środku nie ma nikogo. Nie wchodź nawet na chwilę. Ile to potrwa, ustalamy dla konkretnego mieszkania.",
  },
  {
    kiedy: "Po zabiegu",
    tekst: "Otwieramy okna i wietrzymy wszystkie pokoje. Powiemy Ci, kiedy możesz wrócić. Dopiero wtedy wnosisz rośliny i wpuszczasz zwierzęta.",
  },
];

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
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="relative overflow-clip rounded-2xl">
          <div className={`wrap hero-foto hero-foto-jasne [--foto-bok:20px] [--pod-zdjeciem:512px] ${s.hero}`}>
            <div className="pt-2 pb-8 sm:pt-8 lg:py-12">
              <Okruszki slug="ozonowanie-i-dezodoryzacja" nazwa={p.nazwa} className="text-sm text-tekst-2 sm:text-base" />
              <h1
                id="h1"
                className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-3 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
              >
                {bezSierot(p.h1)}
              </h1>
              <p className="mt-4 max-w-[500px] sm:text-lg text-tekst-2 sm:mt-6">
                {bezSierot(
                  "Usuwamy zapach dymu, spalenizny i zwierząt. Najpierw sprzątamy to, co pachnie, a ozonujemy na końcu.",
                )}
              </p>
              <KontaktHero className="mt-5 sm:mt-8" />
            </div>
            <Image
              src={salon}
              alt="Pracownik w kombinezonie i masce rozpyla środek w salonie z jasnymi kanapami"
              placeholder="blur"
              preload
              sizes="(min-width: 2080px) 50vw, (min-width: 1024px) 1040px, 118vw"
              className={`hero-foto-obraz max-sm:object-[25%_18%]! ${s.salon}`}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="kolejnosc-h2" className="jasna wrap grid gap-6 py-11 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div>
          <h2 id="kolejnosc-h2" className="naglowek-sekcji">
            {bezSierot("Dlaczego ozonujemy dopiero po sprzątaniu")}
          </h2>
        </div>
        <div className={`linki-tekst grid gap-5 text-lg`}>
          <p>
            {bezSierot(
              "Ozon reaguje z zapachem w powietrzu i na powierzchniach, do których dotrze. Nie wejdzie do środka materaca ani pod panele. Jeśli tam zostanie źródło, zapach wróci.",
            )}
          </p>
          <p>
            {zeZnacznikami(
              "Dezodoryzacja to całe usuwanie zapachu: szukanie źródła, mycie, wyniesienie nasiąkniętych rzeczy i na końcu ozon. W mieszkaniu [po zbieraczu](/sprzatanie-po-zbieraczach) większość zapachu znika razem z rzeczami i ozonować już nie trzeba.",
            )}
          </p>
          <p>
            {bezSierot(
              "Zakres sprzątania i cena zależą od metrażu, od tego, co się w mieszkaniu wydarzyło, i od tego, jak długo już czuć zapach.",
            )}
          </p>
        </div>
      </section>

      <section aria-labelledby="zrodla-h2" className="px-3 sm:px-4">
        <div className="wyspa-zielen rounded-2xl py-11 sm:py-20 lg:py-24">
          <div className="wrap">
            <h2 id="zrodla-h2" className="naglowek-sekcji">
              Co usunąć, zanim włączymy ozon
            </h2>
            <JednoOtwarte start="0" tag="ul" className="zwijane mt-6 border-b border-white/20 lg:mt-12">
              {zrodla.map((z, i) => (
                <li key={z.nazwa} className="border-t border-white/20 sm:grid sm:gap-3 sm:py-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
                  <Zwijany nr={i} tytul={bezSierot(z.nazwa)} className="text-[22px] leading-tight lg:text-[28px]">
                    <div>
                      <p className="sm:text-lg">{bezSierot(z.najpierw)}</p>
                      <p className="text-na-zielonym sm:mt-2">
                        {bezSierot(`Ozonowanie: ${z.ozon.charAt(0).toLowerCase()}${z.ozon.slice(1)}`)}
                      </p>
                      {z.link && (
                        <a href={z.link.href} className="inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-4 hover:decoration-2">
                          {z.link.napis}
                        </a>
                      )}
                    </div>
                  </Zwijany>
                </li>
              ))}
            </JednoOtwarte>
          </div>
        </div>
      </section>

      <section aria-labelledby="dzien-h2" className="jasna wrap py-11 sm:py-20 lg:py-28">
        <h2 id="dzien-h2" className="naglowek-sekcji">
          Mieszkanie w&nbsp;dniu ozonowania
        </h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8 lg:mt-12 lg:gap-12">
          {dzien.map((x) => (
            <li key={x.kiedy} className="border-t-2 border-czern pt-4">
              <h3 className="text-[22px] leading-tight lg:text-[28px]">{x.kiedy}</h3>
              <p className="mt-2 text-tekst-2 sm:text-lg lg:mt-3">{bezSierot(x.tekst)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="nierob-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl bg-czern py-11 text-white sm:py-20 lg:py-24">
          <div className="wrap">
            <h2 id="nierob-h2" className="naglowek-sekcji">
              Co nie usunie zapachu z&nbsp;mieszkania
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

      <WiecejOUsludze {...wiecej} />

      <PytaniaPodstrony p={p} />
    </>
  );
}
