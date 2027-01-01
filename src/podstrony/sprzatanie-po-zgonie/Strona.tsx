import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import korytarz from "@/zdjecia/pracownik-w-jasnym-korytarzu.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, OpinieGrupy, PraceUslugi } from "../CzesciGrup";
import { sprzataniePoZgonie as p } from "./dane";
import { miasta, opiniaNaStart, opinie, prace } from "./tresc";
import { Drzwi } from "./Drzwi";
import { PlanMieszkania } from "./PlanMieszkania";
import { Polka } from "./Polka";
import s from "./style.module.css";

export function SprzataniePoZgonie() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className={`${s.wyspa} hero-kolej relative isolate overflow-clip rounded-2xl bg-zielony-ciemny text-white`}>
          <div className="wrap hero-rozpusc lg:flex lg:min-h-[min(760px,calc(100svh-132px))] lg:items-center">
            <div className="hero-rozpusc relative z-10 pt-4 sm:pt-10 lg:w-[56%] lg:py-14">
              <Okruszki slug="sprzatanie-po-zgonie" nazwa={p.nazwa} className="text-na-zielonym [&_a]:text-white" />
              <h1
                id="h1"
                className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-4 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
              >
                {bezSierot(p.h1)}
              </h1>
              <p className="mt-4 max-w-[520px] sm:text-lg text-na-zielonym sm:mt-6 xl:text-[22px] xl:leading-normal">
                {bezSierot(
                  "Sprzątamy i dezynfekujemy mieszkanie po zmarłym, usuwamy zapach. Jeśli chcesz, wyniesiemy też rzeczy. Powiedz tylko tyle, ile potrafisz.",
                )}
              </p>
              <KontaktHero ciemne className="mt-5 sm:mt-8" />
              <OpiniaHero o={opiniaNaStart} ciemne className="lg:max-w-[440px] mt-5 border-t border-white/20 pt-5 sm:mt-6 sm:pt-6" />
            </div>
          </div>
          <Drzwi />
        </div>
      </section>

      <PraceUslugi {...prace} />

      <section aria-labelledby="rzeczy-h2" className="px-3 sm:px-4">
        <div className="overflow-clip rounded-2xl bg-zielony-ciemny pt-14 pb-10 text-white sm:pt-20 lg:pt-24 lg:pb-14">
          <div className="wrap text-center">
            <h2 id="rzeczy-h2" className="naglowek-sekcji mx-auto max-w-[860px]">
              {bezSierot("Powiedz, które rzeczy zmarłego mają zostać")}
            </h2>
            <p className="mx-auto mt-5 max-w-[600px] text-lg text-na-zielonym lg:mt-6">
              {bezSierot(
                "Listę możesz podać przez telefon, jeśli nie chcesz tam wchodzić. Pomyśl zwłaszcza o tych rzeczach:",
              )}
            </p>
          </div>
          <Polka />
        </div>
      </section>

      <section aria-labelledby="plan-h2" className="jasna wrap py-11 sm:py-20 lg:py-28">
        <h2 id="plan-h2" className="naglowek-sekcji">
          {bezSierot("Od czego zależy zakres i cena sprzątania po zgonie?")}
        </h2>
        <p className="mt-4 max-w-[640px] text-lg text-tekst-2 lg:mt-6">
          {bezSierot("Najbardziej od tego, ile czasu minęło od śmierci. Wybierz odpowiedź i zobacz typową sytuację na planie.")}
        </p>
        <PlanMieszkania />
        <p className="mt-8 max-w-[640px] text-tekst-2 lg:mt-10">
          {bezSierot("Liczy się też metraż, ilość rzeczy do wywiezienia i dojazd. Wycenę podamy po krótkiej rozmowie.")}
        </p>
      </section>

      <OpinieGrupy {...opinie} />

      <section aria-labelledby="sluzby-h2" className="jasna wrap py-11 sm:py-20 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-24">
          <div className="relative overflow-hidden rounded-xl max-lg:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src={korytarz}
              alt="Pracownik w bluzie z logo Pogotowia Sanitarnego idzie jasnym korytarzem z opryskiwaczem w ręku"
              fill
              sizes="(min-width: 1280px) 620px, (min-width: 1024px) 55vw, 100vw"
              placeholder="blur"
              className="object-cover object-[42%_45%] lg:object-[38%_50%]"
            />
          </div>
          <div>
            <h2 id="sluzby-h2" className="naglowek-sekcji">
              {bezSierot("Kiedy można zacząć sprzątanie po zgonie?")}
            </h2>
            <div className={`linki-tekst ${s.linki} mt-6 max-w-[540px] space-y-4 lg:mt-8`}>
              <p>
                {bezSierot(
                  "Gdy policja lub prokurator pozwolą wejść do mieszkania. Zadzwonić możesz wcześniej.",
                )}
              </p>
              <p>
                {bezSierot(
                  "Do przyjazdu Pogotowia Sanitarnego nie szoruj podłogi, bo woda wciera zabrudzenie głębiej.",
                )}
              </p>
              <p>
                {zeZnacznikami(
                  "Sprzątamy też [po pożarze](/sprzatanie-po-pozarze) i [po zalaniu](/sprzatanie-po-zalaniu).",
                )}
              </p>
              <p>
                {zeZnacznikami(
                  "Formalności opisujemy w poradniku [co zrobić po śmierci bliskiej osoby](/blog/co-zrobic-po-smierci-bliskiej-osoby-w-mieszkaniu).",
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
