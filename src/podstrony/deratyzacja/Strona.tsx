import Image from "next/image";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import auto from "@/zdjecia/auto-dostawcze.jpg";
import karmnik from "@/zdjecia/karmnik-deratyzacja.jpg";
import { KontaktHero, Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, OpinieGrupy, WiecejOUsludze } from "../CzesciGrup";
import { deratyzacja as p } from "./dane";
import { miasta, opinie, opiniaNaStart, wiecej } from "./tresc";
import { Dom } from "./Dom";
import { Otwory } from "./Otwory";
import s from "./style.module.css";


const SLADY = [
  {
    nazwa: "Nadgryzienia",
    opis: "Opakowania z jedzeniem, drewno, kable. Nie dotykaj przegryzionego przewodu. Wyłącz bezpiecznik i wezwij elektryka.",
  },
  {
    nazwa: "Odchody",
    opis: "Mysie są drobne jak ziarno ryżu, do 8 mm. Szczurze mają zwykle od 12 do 20 mm. Szukaj ich pod zlewem, za lodówką i wzdłuż ścian piwnicy.",
  },
  {
    nazwa: "Odgłosy",
    opis: "Drapanie i chrobotanie w ścianie albo nad sufitem, najczęściej po zmroku, gdy w domu robi się cicho.",
  },
  {
    nazwa: "Smugi",
    opis: "Szczury chodzą stale tą samą drogą, przy ścianie. Zostaje po nich ciemny, tłusty ślad na tynku i rurach.",
  },
];

export function Deratyzacja() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="rounded-2xl bg-czern text-white">
          <div className={`wrap ${s.hero}`}>
            <div className="lg:py-6">
              <Okruszki slug="deratyzacja" nazwa={p.nazwa} className="text-na-czarnym [&_a]:text-white" />
              <h1
                id="h1"
                className="mt-1 text-[36px] leading-[1.06] sm:mt-4 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
              >
                {bezSierot(p.h1)}
              </h1>
              <p className="mt-4 max-w-[500px] text-lg text-na-czarnym sm:mt-6">
                {bezSierot(
                  "Myszy w domu, szczury w piwnicy albo na podwórku. Na deratyzację przyjeżdżamy do mieszkań, wspólnot i firm.",
                )}
              </p>
              <KontaktHero ciemne className="mt-5 sm:mt-8" />
              <OpiniaHero o={opiniaNaStart} ciemne className="mt-5 border-t border-white/20 pt-5 sm:mt-6 sm:pt-6" />
            </div>
            <div className={s.auto}>
              <Image
                src={auto}
                alt="Biały bus firmy z wielkim szczurem namalowanym na boku"
                placeholder="blur"
                preload
                sizes="(min-width: 1024px) 50vw, 92vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="otwory-h2" className="py-14 sm:py-20 lg:py-28">
        <div className="wrap mb-10 sm:mb-16 lg:mb-20">
          <h2 id="otwory-h2" className="naglowek-sekcji">
            Tyle wystarczy, żeby weszły
          </h2>
          <p className="mt-4 max-w-[560px] text-lg text-tekst-2">
            {bezSierot("To fragment ściany przy podłodze w skali 1:1. Wymiary są przybliżone, a gryzonie potrafią otwór powiększyć zębami.")}
          </p>
        </div>
        <Otwory />
      </section>

      <section aria-labelledby="dom-h2" className="px-3 sm:px-4">
        <div className="overflow-hidden rounded-2xl bg-czern text-white">
          <div className="wrap grid gap-x-14 pt-12 max-lg:pb-10 max-lg:[&>:nth-child(3)]:mt-8 sm:pt-16 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:pt-20 lg:[&>:nth-child(2)]:col-start-1 lg:[&>:nth-child(2)]:row-span-2 lg:[&>:nth-child(2)]:row-start-1 lg:[&>:nth-child(2)]:self-end lg:[&>:nth-child(3)]:col-start-2 lg:[&>:nth-child(3)]:pb-20">
            <h2 id="dom-h2" className="naglowek-sekcji mb-6 lg:col-start-2 lg:mb-10">
              {bezSierot("Pięć dróg do Twojej kuchni")}
            </h2>
            <Dom />
          </div>
        </div>
      </section>

      <section aria-labelledby="slady-h2" className="py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 id="slady-h2" className="naglowek-sekcji mb-10 max-w-[760px] sm:mb-16 lg:mb-20">
            {bezSierot("Myszy i szczury zostawiają ślady")}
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

      <section aria-labelledby="opieka-h2" className="px-3 sm:px-4">
        <div className="overflow-hidden rounded-2xl bg-mieta-tlo lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Image
            src={karmnik}
            alt="Czarny karmnik deratyzacyjny z napisem „Nie dotykać” przy ścianie w korytarzu piwnicy"
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 96vw"
            className="aspect-[4/3] h-full w-full object-cover object-[50%_62%] lg:aspect-auto"
          />
          <div className="px-5 py-10 sm:px-10 sm:py-14 lg:py-20 lg:pr-[max(32px,calc((100vw-1240px)/2+16px))] lg:pl-14">
            <h2 id="opieka-h2" className="naglowek-sekcji">
              {bezSierot("Stała kontrola dla wspólnot i firm")}
            </h2>
            <p className="mt-5 text-lg text-tekst-2">
              {bezSierot(
                "W blokach, magazynach i halach rozstawiamy karmniki, potem je sprawdzamy i wymieniamy ich zawartość. Po śladach w środku widać, czy gryzonie nadal chodzą i w której części budynku. Możemy też przejąć kontrolę stacji deratyzacyjnych, które już u Was stoją.",
              )}
            </p>
            <div className="mt-8 border-t border-linia-2 pt-8">
              <h3 className="text-[28px] leading-[1.15] text-zielony-ciemny">
                {bezSierot("Karmnika nie otwieraj i nie przestawiaj")}
              </h3>
              <p className="mt-3 text-tekst-2">
                {bezSierot(
                  "W środku może być trutka, groźna także dla dzieci, psów i kotów. Pokaż dzieciom, jak wygląda karmnik. Jeśli dziecko połknęło trutkę, dzwoń pod 112, a ze zwierzęciem jedź od razu do weterynarza.",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <OpinieGrupy {...opinie} />

      <WiecejOUsludze {...wiecej} />

      <section aria-labelledby="telefon-h2" className="py-14 sm:py-20 lg:py-28">
        <div className="wrap grid gap-6 lg:grid-cols-2 lg:gap-20">
          <h2 id="telefon-h2" className="naglowek-sekcji">
            Co powiedzieć przez telefon
          </h2>
          <div className={`${s.linki} grid content-start gap-4 text-lg text-tekst-2`}>
            <p>Podaj miejscowość, rodzaj budynku i&nbsp;miejsce, w&nbsp;którym widać ślady.</p>
            <p>
              {zeZnacznikami(
                "Powiedz też, jeśli w budynku stało się coś więcej. Zajmujemy się [zalanymi piwnicami](/sprzatanie-po-zalaniu), [mieszkaniami po zgonie](/sprzatanie-po-zgonie) i [po pożarze](/sprzatanie-po-pozarze), także gdy [szkoda jest zgłoszona do ubezpieczyciela](/sprzatanie-z-ubezpieczenia).",
              )}
            </p>
          </div>
        </div>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} wyspa={false} />
    </>
  );
}
