import { ArrowRight } from "lucide-react";
import Image from "@/components/Zdjecie";
import Link from "next/link";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma, grupyUslug } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import bus from "@/zdjecia/auto-bus-firmowy.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, OpinieGrupy, opinia, OpisyUslug } from "../CzesciGrup";
import { sprzatanieSpecjalistyczne as p } from "./dane";
import { Kolejnosc } from "./Kolejnosc";
import s from "./style.module.css";

const NAZWY = Object.fromEntries(
  grupyUslug.find((g) => g.slug === p.slug)!.uslugi.map((u) => [u.slug, u.nazwa]),
);

const INNE = [
  ["Czuć zapach, a brudu nie widać?", "Zobacz [ozonowanie](/ozonowanie-i-dezodoryzacja)."],
  ["Są owady albo gryzonie?", "Potrzebna jest [dezynsekcja](/dezynsekcja) lub [deratyzacja](/deratyzacja)."],
  ["Trzeba tylko wynieść rzeczy?", "Wystarczy [opróżnianie mieszkania](/oproznianie-mieszkan-i-pustostanow)."],
  ["Została jedna stara kanapa?", "Zamów sam [wywóz mebli](/wywoz-odpadow)."],
];

const WEJSCIE = [
  ["Ktoś zmarł nagle", "Zadzwoń pod 112 i poczekaj na służby. Sprzątanie można zacząć, gdy skończą pracę i oddadzą mieszkanie."],
  ["Paliło się", "O wejściu decyduje straż pożarna. Prądu i gazu nie włączaj, dopóki nie sprawdzi ich fachowiec."],
  ["Woda sięga gniazdek", "Nie wchodź do niej. Bezpieczniki wyłącz tylko wtedy, gdy dojdziesz do nich po suchej podłodze."],
];

const OPISY: [string, string][] = [
  [
    "sprzatanie-po-zgonie",
    "Sprzątamy po śmierci naturalnej, po samobójstwie i po zgonie, którego długo nikt nie zauważył. Usuwamy zabrudzone rzeczy, dezynfekujemy miejsce zdarzenia i pozbywamy się zapachu. Na życzenie rodziny opróżniamy też mieszkanie.",
  ],
  [
    "sprzatanie-po-zalaniu",
    "Przyjeżdżamy po awarii rury, po ulewie i po wybiciu ścieków. Zbieramy wodę i muł, myjemy podłogi oraz ściany i wywozimy zniszczone rzeczy. Zalane mieszkanie, piwnicę lub garaż także dezynfekujemy.",
  ],
  [
    "sprzatanie-po-pozarze",
    "Sadza osiada również w pokojach, do których ogień nie dotarł. Zbieramy ją ze ścian, sufitów i mebli, wynosimy spalone rzeczy i usuwamy zapach spalenizny. Pracujemy też w sąsiednich mieszkaniach, jeśli wszedł do nich dym.",
  ],
  [
    "sprzatanie-z-ubezpieczenia",
    "Zalanie, pożar albo zgon może obejmować polisa mieszkania. Zanim zaczniemy, zrób zdjęcia, zgłoś szkodę i zapytaj ubezpieczyciela, czy można już sprzątać. Zakres prac omówimy przez telefon.",
  ],
  [
    "sprzatanie-po-zbieraczach",
    "Opróżniamy mieszkania, w których rzeczy zajęły podłogę, łóżko i kuchnię. Dokumenty i pamiątki odkładamy dla rodziny, resztę wywozimy. Na końcu myjemy pokoje i usuwamy zapach.",
  ],
  [
    "specjalistyczne-doczyszczanie",
    "Czyścimy podłogi, płytki, fugi, łazienki i kuchnie, w których brud zbierał się latami. Powiedz przez telefon, jaka to powierzchnia i czym ktoś już próbował ją umyć.",
  ],
];

const USLUGI = grupyUslug.find((g) => g.slug === p.slug)?.uslugi ?? [];

export function SprzatanieSpecjalistyczne() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className={`hero-foto hero-foto-jasne [--pod-zdjeciem:418px] mt-3 sm:mt-0 ${s.hero}`}>
        <div className={s.tekst}>
          <Okruszki nazwa={p.nazwa} />
          <h1 id="h1" className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.04] sm:mt-2 sm:text-[52px] lg:text-[44px] xl:text-[64px]">
            {p.h1}
          </h1>
          <p className="mt-4 max-w-[560px] sm:text-lg text-tekst-2">
            {bezSierot(
              "Sprzątamy po zgonie, zalaniu i pożarze, także z ubezpieczenia. Przyjeżdżamy do Gliwic, Katowic, Wrocławia, Zakopanego i okolic.",
            )}
          </p>
          <KontaktHero className="mt-6" />
          <OpiniaHero o={opinia("Agnieszka", "Katowice")} className={`${s.opinia} mt-4`} />
        </div>
        <div className={`hero-foto-obraz ${s.zdjecie}`}>
          <Image
            src={bus}
            alt="Oklejony bus Pogotowia Sanitarnego z numerem alarmowym 508 924 141 i listą usług na drzwiach"
            fill
            sizes="(min-width: 1280px) 52vw, (min-width: 1024px) 630px, 97vw"
            preload
            placeholder="blur"
            className="object-cover object-[50%_62%]"
          />
        </div>
        <div className={s.dol}>
          <ul className={s.uslugi}>
            {USLUGI.map((u) => (
              <li key={u.slug}>
                <Link href={`/${u.slug}`} className="group">
                  <span className="podkreslenie">{bezSierot(u.nazwa)}</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="kolejnosc-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className={`${s.wyspa} rounded-2xl bg-zielony-ciemny py-12 text-white sm:py-16 lg:py-20`}>
          <div className="wrap">
            <h2 id="kolejnosc-h2" className="naglowek-sekcji max-w-[14em]">
              {bezSierot("Co się stało i od\u00a0czego zacząć")}
            </h2>
            <Kolejnosc nazwy={NAZWY}>
              <div data-ruch className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8 lg:mt-10">
                <PrzyciskOdslon href={firma.telefonHref} className="shrink-0 max-sm:w-full">
                  Zadzwoń: <span className="liczby">{firma.telefon}</span>
                </PrzyciskOdslon>
                <p className="max-w-[34em] text-lg text-na-zielonym">
                  {bezSierot("Nie musisz znać nazwy usługi. Opowiedz, co widzisz, a my potwierdzimy kolejność.")}
                </p>
              </div>
            </Kolejnosc>
          </div>
        </div>
      </section>

      <OpisyUslug
        naglowek="Co robimy w każdej z sześciu usług"
        wstep="Często potrzebne są dwie usługi naraz, na przykład po pożarze zostaje woda z gaszenia. Zamawiasz je w jednej rozmowie."
        opisy={OPISY}
      />

      <OpinieGrupy
        naglowek="Co piszą klienci po sprzątaniu"
        duza={opinia("Wojtek", "Katowice")}
        male={[opinia("Kasia", "Warszawa"), opinia("Józek", "Katowice")]}
      />

      <section aria-labelledby="inne-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 id="inne-h2" className="naglowek-sekcji">
            {bezSierot("Może wystarczy coś innego")}
          </h2>
          <div className={`${s.linki} ${s.inne} mt-8 grid gap-6 font-display text-[22px] leading-[1.25] font-semibold tracking-[-0.01em] sm:text-[28px] lg:mt-12 lg:gap-8 xl:text-[36px] xl:leading-[1.2]`}>
            {INNE.map(([pytanie, odpowiedz]) => (
              <p key={pytanie}>
                <span className="text-tekst-3">{bezSierot(pytanie)}</span> {zeZnacznikami(odpowiedz)}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="wejscie-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl wyspa-zielen py-12 sm:py-20">
          <div className={`${s.linki} wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16`}>
            <div className="flex flex-col justify-between gap-6">
              <h2 id="wejscie-h2" className="naglowek-sekcji">
                {bezSierot("Zanim wejdziesz do środka")}
              </h2>
            </div>
            <dl className="grid gap-7 lg:gap-9">
              {WEJSCIE.map(([co, rada]) => (
                <div key={co}>
                  <dt className="font-display text-[22px] leading-tight font-extrabold tracking-[-0.02em] lg:text-[28px]">{bezSierot(co)}</dt>
                  <dd className="mt-2 text-lg text-tekst-2">{bezSierot(rada)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <MiastaGrupy
        naglowek="Sprzątanie specjalistyczne w Gliwicach, Katowicach, Wrocławiu i Zakopanem"
        teksty={[
          "Stąd wyjeżdżamy. Sprzątamy też w Zabrzu, Bytomiu, Rudzie Śląskiej i Knurowie.",
          "Przyjeżdżamy do mieszkań po zgonie, zalaniu i pożarze, również w Chorzowie, Sosnowcu i Tychach.",
          "Sprzątamy mieszkania, domy i lokale, także w Oleśnicy, Oławie i Trzebnicy.",
          "Pracujemy w domach i pensjonatach, także w Kościelisku, Poroninie i Nowym Targu.",
        ]}
        dalej="Mieszkanie jest w innym mieście? Zlecenia przyjmujemy w [całej Polsce](/cala-polska)."
      />

      <PytaniaPodstrony p={p} />
    </>
  );
}
