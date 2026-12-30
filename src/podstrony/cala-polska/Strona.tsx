import { DwieCzesci } from "@/components/DwieCzesci";
import Link from "next/link";
import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { firma } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import ciagnik from "@/zdjecia/ciagnik-na-lawecie.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { Cytat, MiastaGrupy, WiecejOUsludze } from "../CzesciGrup";
import { calaPolska as p } from "./dane";
import { MapaOpinii } from "./MapaOpinii";
import { miejsca, wojewodztwa } from "./miejsca";
import { cytat, miasta, wiecej } from "./tresc";
import s from "./style.module.css";

const rozmowa = [
  [
    "Mieszkam w Gdańsku, a mieszkanie po tacie jest pod Lublinem.",
    "Podaj miejscowość i powiedz, co się stało. Ustalimy termin.",
  ],
  ["Klucze ma sąsiadka.", "Daj nam jej numer. Umówimy się z nią na otwarcie drzwi."],
  [
    "Nie wiem, jak to teraz wygląda.",
    "Jeśli można już bezpiecznie wejść, poproś ją o kilka zdjęć i opowiedz nam, co na nich widać.",
  ],
  [
    "A jeśli na miejscu okaże się, że trzeba zrobić więcej?",
    "Najpierw zadzwonimy do Ciebie. Zakres zmienimy dopiero za Twoją zgodą.",
  ],
];

export function CalaPolska() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <MapaOpinii
          miejsca={miejsca}
          zrodlo={
            <p className="mt-8 border-t border-white/20 pt-4 text-[14px] text-na-zielonym">
              Opinie wystawili klienci na Fixly, przepisujemy je bez poprawek.{" "}
              <a
                href={firma.fixlyUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-1 underline-offset-4 hover:decoration-2"
              >
                Przeczytaj wszystkie na Fixly
              </a>
            </p>
          }
        >
          <Okruszki nazwa={p.nazwa} className="text-na-zielonym [&_a]:text-white" />
          <h1
            id="h1"
            className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-4 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
          >
            {bezSierot(p.h1)}
          </h1>
          <p className="mt-4 max-w-[480px] sm:text-lg text-na-zielonym sm:mt-6">
            {bezSierot("Podaj miejscowość, ustalimy termin. Na mapie są miasta, z których klienci wystawili nam opinie.")}
          </p>
          <KontaktHero ciemne className="mt-5 sm:mt-8" />
        </MapaOpinii>
      </section>

      <section aria-labelledby="rozmowa-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 id="rozmowa-h2" className="naglowek-sekcji max-w-[900px]">
            {bezSierot("Mieszkasz daleko? Wystarczy telefon")}
          </h2>
          <p className="mt-5 max-w-[600px] text-lg text-tekst-2">
            {bezSierot("Rodzina często mieszka w innym mieście niż bliski, który zmarł, albo niż zalane mieszkanie. Taka rozmowa może wyglądać tak:")}
          </p>
          <dl className={`${s.rozmowa} mt-10 lg:mt-16`}>
            {rozmowa.map(([ty, my]) => (
              <div key={ty} className={s.wymiana}>
                <dt className={s.klient}>
                  <span className="sr-only">Ty: </span>
                  {bezSierot(ty)}
                </dt>
                <dd className={s.my}>
                  <span className="sr-only">My: </span>
                  {bezSierot(my)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <WiecejOUsludze {...wiecej} className="pb-3 sm:pb-4" />

      <section aria-labelledby="kraj-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl bg-czern py-11 text-white [--obwodka:#fff] sm:py-20 lg:py-24">
          <div className="wrap">
            <h2 id="kraj-h2" className="naglowek-sekcji max-w-[900px]">
              Przyjmujemy zlecenia z&nbsp;16 województw
            </h2>
            <p className="mt-4 max-w-[640px] text-lg text-na-czarnym sm:mt-6">
              {bezSierot("Siedzibę mamy w Gliwicach, a oddziały we Wrocławiu i w Zakopanem. Zobacz, skąd jest najbliżej do Twojego województwa.")}
            </p>
            <div className={s.kraj}>
              {wojewodztwa.map((w) => (
                <div key={w.adres}>
                  <h3>
                    <Link href={w.adres}>{w.miasto}</Link>
                  </h3>
                  <ul>
                    {w.lista.map((nazwa) => (
                      <li key={nazwa}>{nazwa}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-[640px] text-na-czarnym sm:text-lg [&_a]:font-semibold [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4">
              {zeZnacznikami("W śląskim najczęściej pracujemy w Gliwicach i okolicach oraz w [Katowicach](/katowice).")}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="sprawy-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="linki-tekst">
            <h2 id="sprawy-h2" className="naglowek-sekcji">
              <DwieCzesci tekst="Z czym przyjedziemy|do każdego województwa" />
            </h2>
            <p className="mt-6 text-[22px] leading-normal lg:mt-10 xl:text-[28px] xl:leading-[1.45]">
              {zeZnacznikami(
                "W całej Polsce pomagamy rodzinom, które potrzebują [sprzątania po zgonie](/sprzatanie-po-zgonie), i właścicielom mieszkań [po zalaniu](/sprzatanie-po-zalaniu) albo [po pożarze](/sprzatanie-po-pozarze). Jeśli szkodę zgłaszasz z polisy, przeczytaj najpierw o [sprzątaniu z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
              )}
            </p>
            <p className="mt-6 max-w-[600px] text-lg text-tekst-2">
              {zeZnacznikami(
                "Przy mniejszych zleceniach, takich jak [dezynsekcja](/dezynsekcja), [deratyzacja](/deratyzacja) czy [wywóz odpadów](/wywoz-odpadow), zadzwoń i zapytaj o swoją okolicę. Od razu powiemy, czy przyjedziemy.",
              )}
            </p>
            <Cytat o={cytat} className="mt-8 max-w-[600px]" />
          </div>
          <div className="zdjecie-zoom relative overflow-hidden rounded-xl max-lg:aspect-[4/3] lg:min-h-[460px]">
            <Image
              src={ciagnik}
              alt="Zielony ciągnik z ładowaczem na przyczepie, gotowy do drogi"
              fill
              sizes="(min-width: 1280px) 574px, (min-width: 1024px) 51vw, (min-width: 768px) 94vw, 95vw"
              placeholder="blur"
              className="object-cover object-[50%_60%]"
            />
          </div>
        </div>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} linia={false} />
    </>
  );
}
