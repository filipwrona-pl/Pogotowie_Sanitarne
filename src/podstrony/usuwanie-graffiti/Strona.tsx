import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import elewacja from "@/zdjecia/elewacja-z-podnosnika.jpg";
import podnosnik from "@/zdjecia/praca-z-podnosnika.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { Cytat, MiastaGrupy, OpiniaHero, WiecejOUsludze } from "../CzesciGrup";
import { usuwanieGraffiti as p } from "./dane";
import { cytat, miasta, opiniaNaStart, wiecej } from "./tresc";
import { Elewacja } from "./Elewacja";
import { ListaMaterialow } from "./ListaMaterialow";
import { NapisHero } from "./NapisHero";
import { Definicje, rysunki } from "./Sciany";
import s from "./style.module.css";

const CEGLY = [
  [0, 0, "#e5e4df"], [120, 0, "#ebeae5"], [240, 0, "#e1e0db"], [360, 0, "#e8e7e2"],
  [-60, 44, "#eae9e4"], [60, 44, "#e3e2dd"], [180, 44, "#e9e8e3"], [300, 44, "#e6e5e0"], [420, 44, "#eae9e4"],
  [0, 88, "#e9e8e3"], [120, 88, "#e2e1dc"], [240, 88, "#eae9e4"], [360, 88, "#e4e3de"],
  [-60, 132, "#e3e2dd"], [60, 132, "#ebeae5"], [180, 132, "#e5e4df"], [300, 132, "#eae9e4"], [420, 132, "#e3e2dd"],
] as const;

// Odsłonięta cegła pod tynkiem. Tekst stoi na gładkim tynku, napis na cegle.
function Mur() {
  return (
    <>
      <svg className={s.cegly} aria-hidden="true" focusable="false">
        <defs>
          <pattern id="graf-cegly" width="480" height="176" patternUnits="userSpaceOnUse">
            <rect width="480" height="176" fill="#f4f5f1" />
            {CEGLY.map(([x, y, kolor]) => (
              <rect key={`${x}-${y}`} x={x + 2} y={y + 2} width="116" height="40" rx="2" fill={kolor} stroke="#0d100e" strokeOpacity="0.1" />
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#graf-cegly)" />
      </svg>
      <svg className={s.tynk} viewBox="0 0 1400 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path
          d="M0 0V34L38 40L82 30L131 44L170 41L214 52L268 38L330 43L371 33L420 36L468 50L531 46L577 34L640 40L702 28L758 39L811 35L870 49L922 42L980 53L1033 37L1090 41L1148 30L1201 44L1262 38L1310 50L1356 41L1400 45V0Z"
          fill="#f7f7f3"
        />
        <path
          d="M0 34L38 40L82 30L131 44L170 41L214 52L268 38L330 43L371 33L420 36L468 50L531 46L577 34L640 40L702 28L758 39L811 35L870 49L922 42L980 53L1033 37L1090 41L1148 30L1201 44L1262 38L1310 50L1356 41L1400 45"
          fill="none"
          stroke="#0d100e"
          strokeOpacity="0.28"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </>
  );
}

const zdjecia = [
  ["Z daleka", "Cała ściana razem z drzwiami, oknem albo człowiekiem. Po nich widać, jak duży jest napis."],
  ["Z bliska", "Kawałek napisu z odległości dłoni. Tu widać, na czym jest farba."],
  ["Wysokość", "Napisz, czy da się dosięgnąć z ziemi, czy to pierwsze piętro albo wyżej."],
] as const;

export function UsuwanieGraffiti() {
  return (
    <>
      <Definicje />

      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className={`hero-kolej ${s.hero}`}>
          <div className="wrap hero-rozpusc pt-3 sm:pt-7">
            <Okruszki slug="usuwanie-graffiti" nazwa={p.nazwa} className="text-tekst-2" />
            <h1 id="h1" className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-2 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]">
              {bezSierot(p.h1)}
            </h1>
            <div className="hero-rozpusc mt-4 grid gap-5 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
              <p className="max-w-[560px] max-sm:mt-4 sm:text-lg text-tekst-2 xl:text-[22px] xl:leading-normal">
                {bezSierot(
                  "Usuwamy graffiti z elewacji budynków. Sposób zależy od tego, na czym jest farba, więc dobieramy go po obejrzeniu ściany lub zdjęć.",
                )}
              </p>
              <div className="hero-rozpusc">
                <KontaktHero className="max-sm:mt-5" />
                <OpiniaHero o={opiniaNaStart} className="mt-5 border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
              </div>
            </div>
          </div>
          <div className={s.mur}>
            <Mur />
            <NapisHero />
          </div>
        </div>
      </section>

      <section aria-labelledby="material-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className={`${s.ciemna} rounded-2xl bg-czern py-11 text-white sm:py-20`}>
          <div className="wrap">
            <h2 id="material-h2" className="naglowek-sekcji">
              Na czym jest napis?
            </h2>
            <ListaMaterialow rysunki={rysunki} />
          </div>
        </div>
      </section>

      <section aria-labelledby="czas-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 id="czas-h2" className="naglowek-sekcji max-w-[900px]">
            {bezSierot("Świeży napis schodzi łatwiej niż stary")}
          </h2>
          <div className="mt-6 grid gap-5 text-lg lg:mt-10 lg:grid-cols-12 lg:gap-x-8">
            <p className="text-[22px] leading-normal lg:col-span-6">
              {bezSierot(
                "Najlepiej zadzwonić od razu, gdy zauważysz graffiti. Z czasem farba twardnieje i mocniej trzyma się ściany, a obok pierwszego podpisu często pojawia się następny.",
              )}
            </p>
            <div className={`linki-tekst ${s.proza} grid gap-4 text-tekst-2 lg:col-span-5 lg:col-start-8`}>
              <p>
                {bezSierot(
                  "Nie testuj na elewacji kolejnych środków z marketu. Każdy z nich może rozmazać farbę albo odbarwić tynk, a wtedy oprócz napisu jest jeszcze plama.",
                )}
              </p>
              <p>
                {zeZnacznikami(
                  "Jeśli już czymś próbowałeś, powiedz nam czym. Gdy oprócz napisu ściana ma inne zabrudzenia, zajrzyj do [specjalistycznego doczyszczania](/specjalistyczne-doczyszczanie).",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <WiecejOUsludze {...wiecej} />

      <section aria-labelledby="wysoko-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-x-8">
          <div className="zdjecie-zoom relative overflow-hidden rounded-xl max-lg:hidden lg:col-span-4">
            <Image
              src={elewacja}
              alt="Kosz podnośnika przy górnych oknach budynku z szarą elewacją"
              fill
              sizes="(min-width: 1280px) 624px, 54vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-8">
            <h2 id="wysoko-h2" className="naglowek-sekcji">
              {bezSierot("Napis pod oknem na piętrze? Mamy podnośnik")}
            </h2>
            <div className={`linki-tekst ${s.proza} mt-5 max-w-[640px] text-lg text-tekst-2 lg:mt-6`}>
              <p>
                {bezSierot(
                  "Do wyższych części elewacji używamy własnego podnośnika koszowego. Powiedz, czy pod ścianą jest chodnik, trawnik czy parking i czy da się tam wjechać.",
                )}
              </p>
              <Cytat o={cytat} className="mt-6" />
            </div>
            <div className="zdjecie-zoom relative mt-8 aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[16/9]">
              <Image
                src={podnosnik}
                alt="Dwóch pracowników w kamizelkach pracuje z kosza podnośnika przy elewacji kamienicy"
                fill
                sizes="(min-width: 1280px) 790px, (min-width: 1024px) 64vw, 100vw"
                placeholder="blur"
                className="object-cover object-[50%_42%]"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="zdjecia-h2" className="px-3 sm:px-4">
        <div className={`${s.ciemna} overflow-clip rounded-2xl bg-zielony-ciemny pt-14 text-white sm:pt-20`}>
          <div className="wrap">
            <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-x-8">
              <h2 id="zdjecia-h2" className="naglowek-sekcji lg:col-span-7">
                {bezSierot("Jakie zdjęcia graffiti nam wysłać")}
              </h2>
              <p className={`linki-tekst ${s.proza} text-lg text-na-zielonym lg:col-span-5`}>
                {zeZnacznikami(
                  "Wyślij je na [biuro@pogotowiesanitarne.pl](mailto:biuro@pogotowiesanitarne.pl) z adresem budynku i numerem telefonu. Możesz też najpierw zadzwonić.",
                )}
              </p>
            </div>
            <dl className="mt-8 grid gap-5 sm:grid-cols-3 sm:gap-8 lg:mt-12">
              {zdjecia.map(([nazwa, opis]) => (
                <div key={nazwa}>
                  <dt className="font-display text-[22px] leading-tight font-extrabold">{nazwa}</dt>
                  <dd className="mt-1.5 text-na-zielonym">{bezSierot(opis)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Elewacja />
        </div>
      </section>

      <section aria-labelledby="zanim-h2" className="jasna pt-11 sm:pt-20 lg:pt-28 pb-11 sm:pb-20 lg:pb-28">
        <div className="wrap">
          <h2 id="zanim-h2" className="naglowek-sekcji">
            Zanim ściana będzie czysta
          </h2>
          <div className="mt-6 lg:mt-10">
            <div className={s.wiersz}>
              <h3 className={s.temat}>{bezSierot("Gdy budynek jest zabytkiem")}</h3>
              <div className={`linki-tekst ${s.proza} grid gap-3 text-lg text-tekst-2`}>
                <p>
                  {bezSierot(
                    "Budynek jest w rejestrze zabytków? Prace przy nim wymagają pozwolenia wojewódzkiego konserwatora zabytków (art. 36 ustawy o ochronie zabytków). Wniosek składa właściciel albo ktoś inny, kto ma prawo do budynku.",
                  )}
                </p>
                <p>{bezSierot("Zapytaj konserwatora także wtedy, gdy kamienica stoi na starym mieście i nie znasz jej statusu.")}</p>
              </div>
            </div>
            <div className={s.wiersz}>
              <h3 className={s.temat}>{bezSierot("Zgłoszenie na policję")}</h3>
              <div className={`linki-tekst ${s.proza} grid gap-3 text-lg text-tekst-2`}>
                <p>
                  {bezSierot(
                    "Zrób zdjęcia, zapisz datę i zgłoś sprawę, zanim zaczniemy czyścić. Zniszczenie cudzej ściany ściga się na wniosek pokrzywdzonego (art. 288 kodeksu karnego, a przy mniejszej szkodzie art. 124 kodeksu wykroczeń).",
                  )}
                </p>
              </div>
            </div>
            <p className={`linki-tekst ${s.proza} border-t border-linia-2 pt-6 text-lg lg:pt-10 lg:text-[22px] lg:leading-normal`}>
              {zeZnacznikami(
                "Zarządzasz budynkiem? Pod tym samym numerem zgłosisz też sprzątanie [po zgonie](/sprzatanie-po-zgonie), [po zalaniu](/sprzatanie-po-zalaniu), [po pożarze](/sprzatanie-po-pozarze) i [z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
              )}
            </p>
          </div>
        </div>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} />
    </>
  );
}
