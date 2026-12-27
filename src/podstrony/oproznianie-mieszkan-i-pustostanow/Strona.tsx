import { PostepTasmy } from "@/components/klient/PostepTasmy";
import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { firma } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import wywrotka from "@/zdjecia/auto-wywrotka.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { Cytat, MiastaGrupy, OpiniaHero, WiecejOUsludze } from "../CzesciGrup";
import plandeka from "./auto-z-plandeka.jpg";
import gabaryty from "./auto-z-gabarytami.jpg";
import { ZdjecieEtap } from "../ZdjecieEtap";
import { oproznianieMieszkanIPustostanow as p } from "./dane";
import { cytat, miasta, opiniaNaStart, wiecej } from "./tresc";
import korytarzPo from "./korytarz-po.jpg";
import korytarzPrzed from "./korytarz-przed.jpg";
import kuchniaPo from "./kuchnia-po.jpg";
import kuchniaPrzed from "./kuchnia-przed.jpg";
import lazienkaPo from "./lazienka-po.jpg";
import lazienkaPrzed from "./lazienka-przed.jpg";
import { Miejsca } from "./Miejsca";
import { Zaladunek } from "./Zaladunek";

const LINKI =
  "[&_a]:font-semibold [&_a]:text-zielony-ciemny [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4 [&_a:hover]:decoration-2";

const POKOJE = [
  {
    nazwa: "Kuchnia",
    przed: kuchniaPrzed,
    po: kuchniaPo,
    altPrzed: "Kuchnia zasypana workami i opakowaniami, otwarte szafki i pełne blaty",
    altPo: "Ta sama kuchnia bez rzeczy, został zlew i szafka, a na płytkach brud",
  },
  {
    nazwa: "Korytarz",
    przed: korytarzPrzed,
    po: korytarzPo,
    altPrzed: "Korytarz z ubraniami na wieszaku, szafką i workami na podłodze",
    altPo: "Ten sam korytarz pusty, na płytkach widać ślady brudu",
  },
  {
    nazwa: "Łazienka",
    przed: lazienkaPrzed,
    po: lazienkaPo,
    altPrzed: "Łazienka z pralką, na której leżą ubrania i papier",
    altPo: "Ta sama łazienka po wyniesieniu pralki, przed myciem",
  },
];

const przed = [
  [
    "Zgoda",
    "Mieszkanie po zmarłym opróżniaj dopiero wtedy, gdy zgadzają się na to wszyscy spadkobiercy. Przy wynajmie zapytaj właściciela.",
  ],
  [
    "Dokumenty i pamiątki",
    "Zajrzyj do szuflad, kieszeni ubrań i między książki. Odłóż umowy, akty, polisy, zdjęcia i biżuterię.",
  ],
  [
    "Klucze",
    "Przygotuj klucze do mieszkania, piwnicy i bramy. Uprzedź sąsiadów albo administrację, że na klatce będzie ruch.",
  ],
  [
    "Woda i liczniki",
    "Zakręć wodę i zrób zdjęcie liczników. Prąd zostaw, żeby było światło, chyba że instalacja jest zalana albo uszkodzona.",
  ],
] as const;

export function OproznianieMieszkanIPustostanow() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="hero-foto [--pod-zdjeciem:448px] relative overflow-clip rounded-2xl bg-zielony-ciemny text-white [--obwodka:#fff]">
          <div className="wrap lg:flex lg:min-h-[min(760px,calc(100svh-132px))] lg:items-center">
            <div className="pt-4 pb-8 sm:py-10 lg:w-[55%] lg:py-14 lg:pr-8">
              <Okruszki slug="oproznianie-mieszkan-i-pustostanow" nazwa="Opróżnianie mieszkań" className="text-na-zielonym [&_a]:text-white" />
              <h1
                id="h1"
                className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-4 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
              >
                {bezSierot(p.h1)}
              </h1>
              <p className="mt-4 max-w-[520px] sm:text-lg text-na-zielonym sm:mt-6 xl:text-[22px] xl:leading-normal">
                Opróżnianie mieszkań to u&nbsp;nas wyniesienie rzeczy, wywóz i&nbsp;sprzątanie. Pomagamy
                też, gdy trzeba zlikwidować mieszkanie po zmarłym.
              </p>
              <KontaktHero ciemne className="mt-5 sm:mt-8" />
              <OpiniaHero o={opiniaNaStart} ciemne className="mt-5 border-t border-white/20 pt-5 sm:mt-6 sm:pt-6" />
            </div>
          </div>
          <div className="hero-foto-obraz relative aspect-square sm:aspect-[6/5] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[42%]">
            <Image
              src={wywrotka}
              alt="Wywrotka Pogotowia Sanitarnego z podniesioną skrzynią i numerem 508 924 141 na plandece"
              fill
              preload
              sizes="(min-width: 1280px) 50vw, (min-width: 1024px) 60vw, 97vw"
              placeholder="blur"
              className="object-cover object-[50%_35%] sm:max-lg:object-[50%_15%]"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="zaladunek-h2" className="jasna overflow-x-clip py-11 sm:py-20 lg:py-28">
        <div className="wrap">
          <div className="lg:text-center">
            <h2 id="zaladunek-h2" className="naglowek-sekcji">
              Co jest do opróżnienia?
            </h2>
            <p className="mt-4 text-lg text-tekst-2 lg:mt-5">
              Zaznacz jedno albo kilka miejsc. Ułożymy z&nbsp;tego zdanie na początek rozmowy.
            </p>
          </div>
          <Zaladunek />
        </div>
      </section>

      <WiecejOUsludze {...wiecej} />

      <section aria-labelledby="pokoje-h2" className="jasna wrap pt-11 sm:pt-20 lg:pt-28 pb-11 sm:pb-20 lg:pb-28">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="pokoje-h2" className="naglowek-sekcji">
            {bezSierot("Mieszkanie, z którego wynieśliśmy rzeczy")}
          </h2>
          <p className="text-lg text-tekst-2">
            {bezSierot("Drugie zdjęcie w każdej parze zrobiliśmy po wyniesieniu rzeczy, jeszcze przed myciem. Dopiero wtedy widać, ile brudu było pod rzeczami.")}
          </p>
        </div>
        <ul className="tasma tasma-zdjecia tasma-pary mt-8 grid gap-8 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {POKOJE.map((r) => (
            <li key={r.nazwa}>
              <h3 className="mb-3 text-[22px] leading-tight">{r.nazwa}</h3>
              <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-1 lg:gap-3">
                <ZdjecieEtap src={r.przed} alt={r.altPrzed} etap="przed" sizes="(min-width: 1240px) 380px, (min-width: 1024px) 32vw, 50vw" />
                <ZdjecieEtap src={r.po} alt={r.altPo} etap="po" napis="Po wyniesieniu" sizes="(min-width: 1240px) 380px, (min-width: 1024px) 32vw, 50vw" />
              </div>
            </li>
          ))}
        </ul>
        <PostepTasmy ile={POKOJE.length} />
      </section>

      <section aria-labelledby="miejsca-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl bg-czern py-11 text-white [--obwodka:#fff] sm:py-20 lg:py-28">
          <div className="wrap">
            <Miejsca />
          </div>
        </div>
      </section>

      <section aria-labelledby="przed-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
          <div className="grid content-start gap-8 max-lg:order-2 lg:mt-3 lg:gap-12">
            <Image
              src={gabaryty}
              alt="Skrzynia auta wypełniona starymi meblami, zwiniętym dywanem i workami"
              sizes="(min-width: 1280px) 399px, (min-width: 1024px) 32vw, (min-width: 480px) 420px, 91vw"
              placeholder="blur"
              className="w-full max-w-[420px] rounded-xl"
            />
            <p className={`text-lg ${LINKI}`}>
              {zeZnacznikami(
                "Jeśli w mieszkaniu doszło do [zgonu](/sprzatanie-po-zgonie), [zalania](/sprzatanie-po-zalaniu) albo [pożaru](/sprzatanie-po-pozarze), powiedz o tym na początku, bo najpierw zajmiemy się sprzątaniem. Gdy szkodę zgłaszasz [z\u00a0ubezpieczenia](/sprzatanie-z-ubezpieczenia), zrób zdjęcia, zanim cokolwiek wyniesiesz.",
              )}
            </p>
            <Cytat o={cytat} />
          </div>
          <div>
            <h2 id="przed-h2" className="naglowek-sekcji">
              Zanim zaczniemy wynosić
            </h2>
            <JednoOtwarte start="0" className="zwijane mt-8 border-b border-linia-2 lg:mt-11">
              {przed.map(([nazwa, tekst], i) => (
                <div key={nazwa} className="gap-8 border-t border-linia-2 py-5 sm:grid sm:grid-cols-[210px_1fr] sm:py-6">
                  <Zwijany nr={i} tytul={bezSierot(nazwa)} className="text-[22px] leading-tight tracking-tight">
                    <p className="mt-2 text-tekst-2 sm:mt-0 sm:text-lg">{bezSierot(tekst)}</p>
                  </Zwijany>
                </div>
              ))}
            </JednoOtwarte>
          </div>
        </div>
      </section>

      <section aria-labelledby="zarzadcy-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl wyspa-zielen py-11 sm:py-20 lg:py-28">
          <div className="wrap">
            <h2 id="zarzadcy-h2" className="naglowek-sekcji">
              Lokale komunalne i&nbsp;pustostany
            </h2>
            <p className="mt-6 max-w-[1000px] font-display text-[22px] leading-[1.35] font-extrabold tracking-tight text-zielony-ciemny sm:text-[28px] lg:mt-8 lg:text-[36px] lg:leading-[1.25]">
              W&nbsp;Gliwicach opróżniamy lokale i&nbsp;wywozimy gabaryty na podstawie umowy. Ostatnią
              podpisaliśmy w&nbsp;grudniu 2026&nbsp;roku, drugi rok z&nbsp;rzędu.
            </p>
            <div className={`mt-8 grid gap-5 text-lg sm:grid-cols-2 sm:gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-6 ${LINKI}`}>
              <Image
                src={plandeka}
                alt="Biało-niebieskie auto dostawcze ze skrzynią pod plandeką w hali"
                placeholder="blur"
                sizes="(min-width: 1280px) 487px, (min-width: 1024px) 38vw, 91vw"
                className="mb-3 aspect-[3/2] w-full rounded-xl object-cover sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:mb-0"
              />
              <p>
                Zarządzasz budynkiem albo zasobem gminy? Wyślij na{" "}
                <a href={`mailto:${firma.email}`}>{firma.email}</a> adresy lokali, piętra i&nbsp;informację,
                kto wydaje klucze.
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
