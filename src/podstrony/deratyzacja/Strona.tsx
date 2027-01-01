import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { bezSierot } from "@/lib/tekst";
import auto from "@/zdjecia/auto-dostawcze.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, OpinieGrupy, PraceUslugi, WiecejOUsludze } from "../CzesciGrup";
import { deratyzacja as p } from "./dane";
import { miasta, opiniaNaStart, opinie, prace, wiecej } from "./tresc";
import { Dom } from "./Dom";
import karmnik from "./karmnik-przy-smietniku.jpg";
import s from "./style.module.css";

const SLADY = [
  {
    nazwa: "Nadgryzienia",
    opis: "Opakowania, drewno, kable. Przegryzionego przewodu nie dotykaj, wyłącz bezpiecznik i wezwij elektryka.",
  },
  {
    nazwa: "Odchody",
    opis: "Mysie są drobne jak ziarno ryżu, do 8 mm. Szczurze mają zwykle od 12 do 20 mm.",
  },
  {
    nazwa: "Odgłosy",
    opis: "Drapanie i chrobotanie w ścianie albo nad sufitem, najczęściej po zmroku.",
  },
  {
    nazwa: "Smugi",
    opis: "Szczury chodzą stale tą samą drogą i zostawiają ciemny, tłusty ślad na tynku i rurach.",
  },
];

export function Deratyzacja() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="rounded-2xl bg-czern text-white">
          <div className={`wrap hero-foto [--pod-zdjeciem:446px] ${s.hero}`}>
            <div className="lg:py-6">
              <Okruszki slug="deratyzacja" nazwa="Deratyzacja" className="text-na-czarnym [&_a]:text-white" />
              <h1
                id="h1"
                className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-4 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
              >
                {bezSierot(p.h1)}
              </h1>
              <p className="mt-4 max-w-[500px] sm:text-lg text-na-czarnym sm:mt-6">
                {bezSierot(
                  "Myszy w domu, szczury w piwnicy albo na podwórku. Na deratyzację przyjeżdżamy do mieszkań, wspólnot i firm.",
                )}
              </p>
              <KontaktHero ciemne className="mt-5 sm:mt-8" />
              <OpiniaHero o={opiniaNaStart} ciemne className="mt-5 border-t border-white/20 pt-5 sm:mt-6 sm:pt-6" />
            </div>
            <div className={`hero-foto-obraz ${s.auto}`}>
              <Image
                src={auto}
                alt="Biały bus firmy z wielkim szczurem namalowanym na boku"
                placeholder="blur"
                preload
                sizes="(min-width: 1280px) 48vw, (min-width: 1024px) 47vw, (min-width: 640px) 91vw, 104vw"
              />
            </div>
          </div>
        </div>
      </section>

      <PraceUslugi {...prace} className="pt-3 sm:pt-4" />

      <section aria-labelledby="slady-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 id="slady-h2" className="naglowek-sekcji mb-8 max-w-[760px] lg:mb-14">
            {bezSierot("Jak rozpoznać ślady myszy i szczurów")}
          </h2>
          <div className={s.slady}>
            {SLADY.map((x) => (
              <div key={x.nazwa} className={s.slad}>
                <h3>{x.nazwa}</h3>
                <p className="text-tekst-2">{bezSierot(x.opis)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="dom-h2" className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="overflow-clip rounded-2xl bg-czern text-white">
          <Dom className="wrap grid gap-x-14 pt-12 max-lg:pb-10 max-lg:[&>:nth-child(3)]:mt-8 sm:pt-16 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:pt-20 lg:[&>:nth-child(2)]:col-start-1 lg:[&>:nth-child(2)]:row-span-2 lg:[&>:nth-child(2)]:row-start-1 lg:[&>:nth-child(2)]:self-end lg:[&>:nth-child(3)]:col-start-2 lg:[&>:nth-child(3)]:pb-20">
            <div className="mb-6 lg:col-start-2 lg:mb-10">
              <h2 id="dom-h2" className="naglowek-sekcji">
                {bezSierot("Którędy myszy i szczury wchodzą do domu")}
              </h2>
              <p className="mt-4 text-na-czarnym sm:text-lg">
                {bezSierot("Myszy wystarczy szpara ok. 6 mm, szczurowi otwór ok. 15 mm.")}
              </p>
            </div>
          </Dom>
        </div>
      </section>

      <WiecejOUsludze {...wiecej} />

      <OpinieGrupy {...opinie} />

      <section aria-labelledby="opieka-h2" className="px-3 sm:px-4">
        <div className="overflow-clip rounded-2xl wyspa-zielen lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Image
            src={karmnik}
            alt="Czarny karmnik deratyzacyjny przy ogrodzeniu, obok pojemnik na odpady"
            placeholder="blur"
            sizes="(min-width: 1600px) 50vw, (min-width: 1280px) 780px, (min-width: 1024px) 84vw, 96vw"
            className="aspect-[4/3] h-full w-full object-cover object-[0%_50%] lg:aspect-auto"
          />
          <div className="px-5 py-10 sm:px-10 sm:py-14 lg:py-20 lg:pr-[max(32px,calc((100vw-1240px)/2+16px))] lg:pl-14">
            <h2 id="opieka-h2" className="naglowek-sekcji">
              {bezSierot("Stacje deratyzacyjne: stała kontrola dla wspólnot i firm")}
            </h2>
            <p className="mt-5 text-lg text-tekst-2">
              {bezSierot(
                "Rozstawiamy karmniki, sprawdzamy je i wymieniamy ich zawartość. Po śladach w środku widać, w której części budynku są jeszcze gryzonie.",
              )}
            </p>
            <div className="mt-8 border-t border-linia-2 pt-8">
              <h3 className="text-[28px] leading-[1.15] text-zielony-ciemny">
                {bezSierot("Karmnika nie otwieraj i nie przestawiaj")}
              </h3>
              <p className="mt-3 text-tekst-2">
                {bezSierot(
                  "W środku może być trutka, groźna dla dzieci, psów i kotów. Jeśli dziecko ją połknęło, dzwoń pod 112, a ze zwierzęciem jedź od razu do weterynarza.",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} />
    </>
  );
}
