import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { Suwak } from "@/components/Suwak";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import gabaryty from "@/zdjecia/wywoz-gabarytow.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { Cytat, MiastaGrupy, OpiniaHero, WiecejOUsludze } from "../CzesciGrup";
import { ZdjecieEtap } from "../ZdjecieEtap";
import altanaPo from "./altana-po.jpg";
import altanaPrzed from "./altana-przed.jpg";
import czesciPo from "./czesci-aut-po.jpg";
import czesciPrzed from "./czesci-aut-przed.jpg";
import pojemnikiPo from "./pojemniki-po.jpg";
import pojemnikiPrzed from "./pojemniki-przed.jpg";
import ogrodzeniePo from "./wiata-po.jpg";
import ogrodzeniePrzed from "./wiata-przed.jpg";
import { wywozOdpadow as p } from "./dane";
import { cytat, miasta, opiniaNaStart, wiecej } from "./tresc";
import { KlatkaSchodowa } from "./KlatkaSchodowa";
import { SuwakWiaty } from "./SuwakWiaty";
import s from "./style.module.css";

const LINKI =
  "[&_a]:font-semibold [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4 [&_a:hover]:decoration-2";

const cena = [
  [
    "Piętro i winda",
    "Z wysokiego piętra bez windy każdy mebel trzeba znieść po schodach. Jeśli winda jest, sprawdź, czy kanapa się w niej zmieści.",
  ],
  [
    "Zakręt na schodach",
    "Długa kanapa może nie przejść przez półpiętro. Zmierz ją i powiedz, czy klatka jest wąska.",
  ],
  ["Liczba rzeczy", "Policz duże meble. O drobiazgach, które mają pojechać razem z nimi, też wspomnij."],
  [
    "Dojazd do wejścia",
    "Powiedz, czy auto stanie przy drzwiach, czy trzeba przejść przez podwórko. Uprzedź nas o szlabanie i zamkniętej bramie.",
  ],
];

export function WywozOdpadow() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className={`hero-kolej ${s.hero}`}>
        <div className={`hero-rozpusc ${s.heroTekst}`}>
          <Okruszki slug="wywoz-odpadow" nazwa={p.nazwa} className="text-tekst-2" />
          <h1 id="h1" className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-4 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]">
            {bezSierot(p.h1)}
          </h1>
          <p className="mt-4 max-w-[500px] sm:text-lg text-tekst-2 sm:mt-6 xl:text-[22px] xl:leading-normal">
            {bezSierot(
              "Zabieramy kanapy, szafy, materace i inne odpady wielkogabarytowe z mieszkań, piwnic i wiat śmietnikowych.",
            )}
          </p>
          <KontaktHero className="mt-5 sm:mt-8" />
          <OpiniaHero o={opiniaNaStart} className="mt-5 border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
        </div>
        <div className={`${s.heroSuwak} max-sm:mt-5`}>
          <SuwakWiaty />
        </div>
      </section>

      <WiecejOUsludze {...wiecej} className="pt-3 sm:pt-4" />

      <section aria-labelledby="cena-h2" className="jasna wrap py-11 sm:py-20 lg:py-28">
        <h2 id="cena-h2" className="naglowek-sekcji max-w-[900px]">
          {bezSierot("Od czego zależy cena wywozu mebli")}
        </h2>
        <div className={s.przekroj}>
          <KlatkaSchodowa />
          <ul className={s.pietraTekst}>
            {cena.map(([tytul, tekst]) => (
              <li key={tytul}>
                <h3 className="text-[22px] leading-tight xl:text-[28px]">{tytul}</h3>
                <p className="mt-2 max-w-[560px] text-tekst-2 xl:text-lg xl:leading-normal">{bezSierot(tekst)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="wspolnoty-h2" className="px-3 sm:px-4">
        <div className={s.zielona}>
          <div className="wrap">
            <h2 id="wspolnoty-h2" className="naglowek-sekcji max-w-[900px]">
              {bezSierot("Wiata pełna mebli? Zabierzemy je")}
            </h2>
            <div className={`mt-5 grid gap-5 text-lg text-na-zielonym lg:mt-8 lg:grid-cols-2 lg:gap-16 [&_a]:text-white ${LINKI}`}>
              <p>
                {bezSierot(
                  "Zarządzasz wspólnotą albo budynkiem? Podaj adres wiaty, powiedz, co w niej leży i kto otworzy bramę. Jeśli meble stoją też w piwnicy albo na korytarzu, zgłoś wszystko od razu.",
                )}
              </p>
              <p>
                {zeZnacznikami(
                  "Pojedynczego mieszkania też nie odsyłamy. Podaj miejscowość i liczbę mebli, a powiemy, co dalej.",
                )}
              </p>
            </div>
            <div className={s.umowa}>
              <h3 className="text-[22px] leading-tight lg:text-[28px]">{bezSierot("Umowa w Gliwicach drugi rok z rzędu")}</h3>
              <p className="mt-2 max-w-[620px] text-lg text-na-zielonym">
                {bezSierot("Na jej podstawie wywozimy gabaryty i opróżniamy lokale. Najnowszą podpisaliśmy w grudniu 2026 roku.")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="osiedla-h2" className="jasna wrap pt-11 sm:pt-20 lg:pt-28 pb-11 sm:pb-20 lg:pb-28">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="osiedla-h2" className="naglowek-sekcji">
            {bezSierot("Cztery miejsca przed wywozem i po nim")}
          </h2>
          <p className="text-lg text-tekst-2">
            {bezSierot("Meble, kartony i części samochodowe, które leżały przy śmietnikach. Przesuń suwak na zdjęciu, żeby zobaczyć to samo miejsce po wywozie.")}
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          <div className="col-span-2">
            <Suwak
              przed={ogrodzeniePrzed}
              po={ogrodzeniePo}
              altPrzed="Ogrodzone miejsce na odpady pełne płyt meblowych, drzwi i czerwonych siedzisk"
              altPo="To samo ogrodzone miejsce po wywozie, pusta kostka brukowa"
              tytul="ogrodzone miejsce na odpady między blokami"
              ramka="aspect-[3/2]"
              rozmiary="(min-width: 1240px) 770px, (min-width: 1024px) 64vw, 100vw"
            />
          </div>
          <Suwak
            przed={altanaPrzed}
            po={altanaPo}
            altPrzed="Blaszana wiata zawalona płytami, deskami i folią"
            altPo="Ta sama blaszana wiata po wywozie, widać pojemniki i czystą kostkę"
            tytul="blaszana wiata"
            ramka="aspect-[4/5] lg:aspect-auto lg:h-full"
            rozmiary="(min-width: 1240px) 385px, (min-width: 1024px) 32vw, 50vw"
          />
          <Suwak
            przed={pojemnikiPrzed}
            po={pojemnikiPo}
            altPrzed="Kartony i śmieci rozrzucone między pojemnikami na szkło i papier"
            altPo="To samo przejście między pojemnikami, już bez śmieci"
            tytul="przejście między pojemnikami"
            ramka="aspect-[4/5]"
            rozmiary="(min-width: 1240px) 380px, (min-width: 1024px) 31vw, 47vw"
          />
          <ZdjecieEtap
            src={czesciPrzed}
            alt="Sterta zderzaków i części samochodowych przed blaszaną wiatą"
            etap="przed"
            sizes="(min-width: 1240px) 380px, (min-width: 1024px) 32vw, 50vw"
            className="object-[60%_50%]"
          />
          <ZdjecieEtap
            src={czesciPo}
            alt="Plac przed blaszaną wiatą po wywozie części samochodowych"
            etap="po"
            sizes="(min-width: 1240px) 380px, (min-width: 1024px) 32vw, 50vw"
          />
        </div>
      </section>

      <section aria-labelledby="cale-h2" className="jasna wrap pb-11 sm:pb-20 lg:pb-28">
        <Image
          src={gabaryty}
          alt="Dwóch mężczyzn trzyma drewnianą skrzynię z napisem Meble przy otwartym białym busie"
          sizes="(min-width: 1240px) 1176px, (min-width: 640px) 100vw, 135vw"
          placeholder="blur"
          className="aspect-[4/3] w-full rounded-xl object-cover sm:aspect-[2/1]"
        />
        <h2 id="cale-h2" className="naglowek-sekcji mt-8 max-w-[1000px] lg:mt-12">
          {bezSierot("Kilka mebli czy całe mieszkanie?")}
        </h2>
        <div className={`mt-5 grid gap-5 text-lg text-tekst-2 lg:mt-8 lg:grid-cols-2 lg:gap-16 [&_a]:text-zielony-ciemny ${LINKI}`}>
          <p>
            {zeZnacznikami(
              "Gdy w środku dalej ktoś mieszka, a do wyrzucenia jest kanapa i szafa, zamów sam wywóz. Gdy mają zostać gołe ściany, lepsze będzie [opróżnienie całego mieszkania](/oproznianie-mieszkan-i-pustostanow). Wtedy zajmujemy się też drobnymi rzeczami z szafek i półek.",
            )}
          </p>
          <p>
            {zeZnacznikami(
              "Meble zniszczyła [woda](/sprzatanie-po-zalaniu) albo [ogień](/sprzatanie-po-pozarze)? Zanim je wyrzucisz, zrób zdjęcia do [ubezpieczenia](/sprzatanie-z-ubezpieczenia). Jeśli w mieszkaniu ktoś zmarł, zacznij od [sprzątania po zgonie](/sprzatanie-po-zgonie).",
            )}
          </p>
        </div>
        <Cytat o={cytat} className="mt-8 lg:mt-12" />
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} linia={false} />

      <div className="h-3 sm:h-4" />
    </>
  );
}
