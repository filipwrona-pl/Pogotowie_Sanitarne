import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, OpinieGrupy, PraceUslugi, WiecejOUsludze } from "../CzesciGrup";
import { Atlas } from "./Atlas";
import { owady } from "./gatunki";
import { dezynsekcja as p } from "./dane";
import { miasta, opiniaNaStart, opinie, prace, wiecej } from "./tresc";
import { Pion } from "./Pion";
import { Podzialka } from "./Podzialka";
import opryskiwacz from "./opryskiwacz.jpg";
import s from "./style.module.css";


const pokoje = [
  {
    nazwa: "Sypialnia",
    zrob: "Pościel i ubrania zamknij w workach. Odsuń łóżko od ściany.",
    zostaw: "Materac i meble zostaw w tym pokoju.",
  },
  {
    nazwa: "Kuchnia",
    zrob: "Schowaj jedzenie i naczynia. Opróżnij szafkę pod zlewem.",
    zostaw: "Nie rozkładaj własnych trutek.",
  },
  {
    nazwa: "Podłogi",
    zrob: "Odkurz podłogę, dywany i listwy. Worek od razu wyrzuć na zewnątrz.",
    zostaw: "Po zabiegu zapytaj nas, kiedy można myć podłogę.",
  },
];

export function Dezynsekcja() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="wrap pt-2 pb-11 sm:pt-6 sm:pb-14 lg:pt-10 lg:pb-20">
        <div className="hero-kolej grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
          <div className="hero-rozpusc">
            <Okruszki slug="dezynsekcja" nazwa="Dezynsekcja" />
            <h1 id="h1" className="mt-3 text-[clamp(36px,10.3vw,46px)] leading-[1.04] sm:text-[52px] lg:text-[44px] xl:text-[64px]">
              {bezSierot(p.h1)}
            </h1>
            <p className="mt-4 max-w-[520px] sm:text-lg text-tekst-2 sm:mt-6">
              {bezSierot("Dezynsekcja to zwalczanie owadów. Usuwamy pluskwy, prusaki, karaluchy, pchły, rybiki i mrówki.")}
            </p>
            <KontaktHero className="mt-6 sm:mt-8" />
            <OpiniaHero o={opiniaNaStart} className="mt-5 border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
          </div>

          <figure className={s.okaz}>
            <Image src={owady[0].duzy} alt={owady[0].alt} preload className={s.okazRysunek} />
            <figcaption className={s.okazOpis}>
              <Podzialka owad={owady[0]} dlugosc={40} />
              <p className="max-w-[220px] leading-snug">
                {bezSierot("Pluskwa w prawdziwej wielkości. Ma 5–7 mm, tyle co pestka jabłka.")}
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      <PraceUslugi {...prace} />

      <section aria-labelledby="atlas-h2" className="jasna wrap pt-6 pb-20 lg:pb-28">
        <div className="mb-8 lg:mb-10 lg:flex lg:items-end lg:justify-between lg:gap-12">
          <h2 id="atlas-h2" className="naglowek-sekcji">
            Jakiego owada widzisz w&nbsp;domu?
          </h2>
          <p className="mt-3 max-w-[440px] text-lg text-tekst-2 lg:mt-0">
            {bezSierot("Żaden nie pasuje? Opisz go nam przez telefon.")}
          </p>
        </div>
        <Atlas />
      </section>

      <WiecejOUsludze {...wiecej} />

      <section aria-labelledby="przygotuj-h2" className="jasna wrap py-11 sm:py-20 lg:py-28">
        <h2 id="przygotuj-h2" className="naglowek-sekcji max-w-[820px]">
          Jak przygotować mieszkanie do dezynsekcji
        </h2>
        <JednoOtwarte start="0" className="zwijane mt-8 border-linia-2 border-b lg:mt-12">
          {pokoje.map((o, i) => (
            <div key={o.nazwa} className="grid gap-x-12 gap-y-2 border-t border-linia-2 py-6 lg:grid-cols-[260px_minmax(0,1.5fr)_minmax(0,1fr)] lg:py-8">
              <Zwijany nr={i} tytul={o.nazwa} className="text-[22px] leading-tight text-zielony-ciemny lg:text-[28px]">
                <p className="lg:text-lg">{bezSierot(o.zrob)}</p>
                <p className="font-semibold lg:text-lg">{bezSierot(o.zostaw)}</p>
              </Zwijany>
            </div>
          ))}
        </JednoOtwarte>
        <p className="mt-6 max-w-[760px] text-lg text-tekst-2">
          {bezSierot(
            "Resztę podamy przez telefon. Powiedz nam, czy w domu są małe dzieci, kobieta w ciąży, ktoś z astmą albo zwierzęta, także rybki.",
          )}
        </p>
      </section>

      <section aria-labelledby="sasiedzi-h2" className="px-3 sm:px-4">
        <div className="overflow-hidden">
          <div className="wrap">
            <div className="mx-auto max-w-[760px] lg:text-center">
              <h2 id="sasiedzi-h2" className="naglowek-sekcji">
                {bezSierot("W bloku owady przechodzą do sąsiadów")}
              </h2>
              <p className="mt-5 text-lg">
                {bezSierot(
                  "Idą wzdłuż rur i przez szpary w stropach. Powiedz o nich administracji i sąsiadom, bo po zabiegu w jednym mieszkaniu mogą wrócić.",
                )}
              </p>
            </div>
          </div>
          <Pion />
        </div>
      </section>

      <OpinieGrupy {...opinie} className="pt-3 sm:pt-4" />

      <section aria-labelledby="monitoring-h2" className="jasna wrap py-20 lg:py-28">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-10 lg:gap-16">
          <Image
            src={opryskiwacz}
            alt="Żółty opryskiwacz na kółkach z silnikiem i rzędem dysz"
            placeholder="blur"
            sizes="(min-width: 1280px) 595px, (min-width: 1024px) 48vw, (min-width: 768px) 49vw, 95vw"
            className="aspect-[6/5] w-full rounded-xl object-cover"
          />
          <div>
            <h2 id="monitoring-h2" className="naglowek-sekcji">
              Kontrola i&nbsp;monitoring owadów po zabiegu
            </h2>
            <div className={`mt-6 space-y-4 text-lg linki-tekst`}>
              <p>
                {bezSierot(
                  "Możemy wrócić i sprawdzić, czy owady się nie pojawiły. Mieszkania i całe budynki obejmujemy też stałym monitoringiem.",
                )}
              </p>
              <p>
                {zeZnacznikami(
                  "Pod tym samym numerem zlecisz sprzątanie [po zgonie](/sprzatanie-po-zgonie), [po zalaniu](/sprzatanie-po-zalaniu) i [po pożarze](/sprzatanie-po-pozarze).",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} linia={false} />
    </>
  );
}
