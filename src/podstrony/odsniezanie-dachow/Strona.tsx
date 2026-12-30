import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { Suwak } from "@/components/Suwak";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { Cytat, MiastaGrupy, OpiniaHero, WiecejOUsludze } from "../CzesciGrup";
import { DachHero } from "./DachHero";
import { odsniezanieDachow as p } from "./dane";
import { cytat, miasta, opiniaNaStart, wiecej } from "./tresc";
import ladowiskoPo from "./ladowisko-po.jpg";
import ladowiskoPrzed from "./ladowisko-przed.jpg";
import { Okap } from "./Okap";
import snieg from "./snieg-z-ladowiska.jpg";
import s from "./style.module.css";
import { WagaSniegu } from "./WagaSniegu";

const podOkapem = [
  ["Odgrodź przejście", "Wystarczy taśma albo barierka, byle dalej od ściany niż krawędź dachu."],
  ["Przestaw auta i rowery", "Także te przy bocznej ścianie, jeśli śnieg może się na nie zsunąć."],
  ["Wskaż inne wejście", "Gdy sople wiszą nad drzwiami, powieś kartkę z informacją, którędy wejść."],
  ["Zostaw sople nam", "Strącane kijem z dołu lub z okna lecą w stronę tego, kto je strąca, a razem z lodem łatwo urwać rynnę."],
] as const;

export function OdsniezanieDachow() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className={s.hero}>
          <DachHero />
          <div className="wrap relative">
            <div className={s.podDachem}>
              <Okruszki slug="odsniezanie-dachow" nazwa={p.nazwa} className="text-na-zielonym [&_a]:text-white" />
              <h1
                id="h1"
                className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-3 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
              >
                {bezSierot(p.h1)}
              </h1>
              <p className="mt-4 max-w-[540px] sm:text-lg text-na-zielonym sm:mt-6 xl:text-[22px] xl:leading-normal">
                {bezSierot("Odśnieżamy dachy hal, sklepów i domów. Usuwamy też sople i nawisy, które wiszą nad przejściem.")}
              </p>
              <KontaktHero ciemne className="mt-5 sm:mt-8" />
              <OpiniaHero o={opiniaNaStart} ciemne className="lg:max-w-[600px] mt-5 border-t border-white/20 pt-5 sm:mt-6 sm:pt-6" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="ladowisko-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
          <Suwak
            przed={ladowiskoPrzed}
            po={ladowiskoPo}
            altPrzed="Lądowisko dla śmigłowców na dachu pod warstwą śniegu"
            altPo="Odśnieżone lądowisko, widać białe i żółte oznaczenia"
            tytul="lądowisko na dachu"
            ramka="aspect-[4/3]"
            rozmiary="(min-width: 1280px) 650px, (min-width: 1024px) 55vw, 100vw"
          />
          <div className="flex flex-col justify-center gap-5 text-lg text-tekst-2 max-lg:-order-1">
            <h2 id="ladowisko-h2" className="naglowek-sekcji text-czern">
              {bezSierot("Odśnieżyliśmy lądowisko na dachu")}
            </h2>
            <p>
              {bezSierot(
                "Służy śmigłowcom, a śnieg zasypał oznaczenia dla pilotów. Zebraliśmy go i znów je widać.",
              )}
            </p>
            <p>
              {bezSierot(
                "Na zwykłym dachu płaskim zdejmujemy ciężar, a na skośnym pilnujemy, żeby śnieg nie zsunął się na ludzi. Pracujemy na obiektach przemysłowych i usługowych.",
              )}
            </p>
            <figure className="mt-2">
              <Image
                src={snieg}
                alt="Hałda śniegu zgarniętego na krawędź lądowiska, obok odsłonięte oznaczenia"
                placeholder="blur"
                sizes="(min-width: 1280px) 464px, (min-width: 1024px) 38vw, (min-width: 768px) 94vw, 95vw"
                className="aspect-[3/2] w-full rounded-xl object-cover"
              />
              <figcaption className="mt-3 text-base">{bezSierot("W trakcie pracy: śnieg zgarnięty na krawędź lądowiska.")}</figcaption>
            </figure>
            <Cytat o={cytat} />
          </div>
        </div>
      </section>

      <section aria-labelledby="waga-h2" data-bez-pojaw className="px-3 sm:px-4">
        <div className="rounded-2xl bg-czern py-11 text-tlo [--obwodka:#fff] sm:py-20 lg:py-24">
          <div className="wrap">
            <h2 id="waga-h2" className="naglowek-sekcji">
              {bezSierot("Ile waży śnieg na dachu")}
            </h2>
            <WagaSniegu />
            <div className={s.alarm}>
              <p className={s.numer}>
                <a href="tel:112" aria-label="Zadzwoń pod 112">
                  112
                </a>
              </p>
              <div>
                <h3 className="text-[22px] leading-tight sm:text-[28px]">
                  {bezSierot("Dach się ugina, drzwi się klinują albo słychać trzaski?")}
                </h3>
                <p className="mt-3 text-lg text-white">
                  {bezSierot("Wyjdź z budynku, zabierz ludzi i zadzwoń pod 112. Nie wchodź na dach.")}
                </p>
              </div>
              <p className="text-na-zielonym">
                {bezSierot(
                  "To wagi przybliżone, a lód waży jeszcze więcej. Ile wytrzyma Twój dach, określa projekt budynku, a ocenia to zarządca lub konstruktor.",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="okap-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 id="okap-h2" className="naglowek-sekcji max-w-[900px]">
            {bezSierot("Sople i nawisy: co zrobić, zanim przyjedziemy")}
          </h2>
          <div className="mt-8 grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:mt-14 lg:gap-20">
            <Okap />
            <JednoOtwarte start="0" tag="ul" className="zwijane">
              {podOkapem.map(([tytul, tekst], i) => (
                <li key={tytul} className="border-t border-linia-2 py-5 last:border-b lg:py-6">
                  <Zwijany nr={i} tytul={bezSierot(tytul)} className="text-[22px] leading-tight lg:text-[28px]">
                    <p className="mt-2 text-tekst-2 sm:text-lg">{bezSierot(tekst)}</p>
                  </Zwijany>
                </li>
              ))}
            </JednoOtwarte>
          </div>
        </div>
      </section>

      <WiecejOUsludze {...wiecej} />

      <section aria-labelledby="telefon-h2" className="jasna pt-11 sm:pt-20 lg:pt-28 pb-11 sm:pb-20 lg:pb-28">
        <div className="wrap">
          <h2 id="telefon-h2" className="naglowek-sekcji">
            {bezSierot("Co powiedzieć przez telefon")}
          </h2>
          <p className={s.rozmowa}>
            {"„Mam "}
            <b>halę w&nbsp;Gliwicach</b>
            {". Dach jest "}
            <b>płaski</b>
            {bezSierot(" i ma około ")}
            <b>600&nbsp;m²</b>
            {". Do krawędzi jest "}
            <b>7&nbsp;metrów</b>
            {", wejście po "}
            <b>drabinie od podwórza</b>
            {". Leży "}
            <b>30&nbsp;cm mokrego śniegu</b>
            {".”"}
          </p>
          <p className="mt-6 max-w-[640px] text-lg text-tekst-2">
            {bezSierot("Z tych kilku zdań wiemy, jaki sprzęt zabrać, i możemy przygotować wycenę. Jeśli którejś liczby nie znasz, zadzwoń mimo to.")}
          </p>
          <div className={`linki-tekst ${s.dopiski}`}>
            <div>
              <h3 className="text-[22px] leading-tight">{bezSierot("Kto odpowiada za odśnieżanie dachu")}</h3>
              <p className="mt-3">
                {bezSierot(
                  "Właściciel lub zarządca. Zgodnie z art. 61 Prawa budowlanego ma zadbać o bezpieczne użytkowanie budynku, także przy intensywnych opadach.",
                )}
              </p>
            </div>
            <div>
              <h3 className="text-[22px] leading-tight">{bezSierot("Gdy śnieg już narobił szkód")}</h3>
              <p className="mt-3">
                {zeZnacznikami(
                  "Pomagamy w [sprzątaniu po zalaniu](/sprzatanie-po-zalaniu) i [sprzątaniu z ubezpieczenia](/sprzatanie-z-ubezpieczenia). Przez cały rok zajmujemy się też [sprzątaniem po zgonie](/sprzatanie-po-zgonie) i [po pożarze](/sprzatanie-po-pozarze).",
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
