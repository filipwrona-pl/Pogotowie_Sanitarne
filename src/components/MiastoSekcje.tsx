import Image from "@/components/Zdjecie";
import Link from "next/link";
import { bezSierot } from "@/lib/tekst";
import { opinia, OpinieGrupy } from "@/podstrony/CzesciGrup";
import ciagnik from "@/zdjecia/ciagnik-na-lawecie.jpg";
import gabaryty from "@/zdjecia/wywoz-gabarytow.jpg";
import korytarz from "@/zdjecia/pracownik-w-jasnym-korytarzu.jpg";
import { zeZnacznikami } from "./artykuly/Czesci";
import { PrzyciskOdslon } from "./PrzyciskOdslon";

// Sekcje, które ma tylko jedno miasto.

const LINK = "font-semibold underline decoration-1 underline-offset-4 hover:decoration-2";

export function GliwiceLokale() {
  return (
    <section aria-labelledby="lokale-h2" className="px-3 sm:px-4">
      <div>
        <div className="wrap pt-11 sm:pt-20 lg:pt-24">
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-16">
            <h2 id="lokale-h2" className="naglowek-sekcji">
              Opróżnianie mieszkań i&nbsp;lokali w&nbsp;Gliwicach
            </h2>
            <div className="max-w-[520px] space-y-4 text-lg">
              <p>
                W&nbsp;grudniu 2026 roku, drugi raz z&nbsp;rzędu, podpisaliśmy umowę na opróżnianie lokali
                i&nbsp;wywóz gabarytów w&nbsp;Gliwicach.
              </p>
              <p>
                To samo robimy dla rodzin i&nbsp;właścicieli:{" "}
                <a href="/oproznianie-mieszkan-i-pustostanow" className={`${LINK} text-zielony-ciemny`}>
                  opróżniamy mieszkania
                </a>
                , piwnice, strychy i&nbsp;garaże, a&nbsp;stare meble wywozimy.
              </p>
            </div>
          </div>
          <Image
            src={gabaryty}
            alt="Dwie osoby ładują skrzynię z meblami do busa"
            sizes="(min-width: 1280px) 1176px, (min-width: 640px) 100vw, 135vw"
            placeholder="blur"
            className="mt-8 mb-14 aspect-[4/3] w-full rounded-xl object-cover sm:mt-12 sm:mb-20 lg:mb-28 sm:aspect-[2/1]"
          />
        </div>
      </div>
    </section>
  );
}

// Wszystkie 21 dzielnic Gliwic, pogrupowane według położenia i spraw, z którymi ludzie dzwonią.
const dzielnice = [
  [
    "Śródmieście, Szobiszowice, Zatorze, Politechnika, Baildona",
    "W starszych budynkach często chodzi o [zalaną piwnicę](/sprzatanie-po-zalaniu), [gołębie na strychu](/zabezpieczenie-przed-ptactwem) albo mieszkanie do opróżnienia.",
  ],
  [
    "Kopernik, Sikornik, Trynek, Obrońców Pokoju, Wojska Polskiego",
    "W bloku woda schodzi piętro niżej, a pluskwy przechodzą do sąsiadów. Sprzątamy też mieszkania [po zgonie](/sprzatanie-po-zgonie) i usuwamy zapach.",
  ],
  [
    "Łabędy, Sośnica, Ligota Zabrska",
    "[Opróżniamy mieszkania](/oproznianie-mieszkan-i-pustostanow), piwnice i komórki, a po [pożarze](/sprzatanie-po-pozarze) usuwamy sadzę i zapach dymu.",
  ],
  [
    "Stare Gliwice, Ostropa, Wójtowa Wieś, Bojków, Brzezinka, Żerniki, Czechowice, Wilcze Gardło",
    "W domach sprzątamy zalane piwnice i garaże. Zajmujemy się też [myszami i szczurami](/deratyzacja).",
  ],
] as const;

export function GliwiceDzielnice() {
  return (
    <section aria-labelledby="dzielnice-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="rounded-2xl bg-zielony-ciemny py-11 text-white [--obwodka:#fff] sm:py-20 lg:py-24">
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <h2 id="dzielnice-h2" className="naglowek-sekcji">
              Przyjeżdżamy do każdej dzielnicy Gliwic
            </h2>
            <p className="max-w-[500px] text-lg text-na-zielonym">
              Siedzibę mamy przy Tarnogórskiej, tej samej ulicy, przy której stoi radiostacja.
            </p>
          </div>
          <ul className="mt-8 grid gap-x-16 sm:grid-cols-2 lg:mt-14">
            {dzielnice.map(([nazwy, tekst]) => (
              <li key={nazwy} className="border-t border-white/20 py-6 lg:py-8">
                <h3 className="text-[22px] leading-[1.2] lg:text-[28px]">{bezSierot(nazwy)}</h3>
                <p className="mt-3 text-lg text-na-zielonym [&_a]:font-semibold [&_a]:text-white [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4 [&_a:hover]:decoration-2">
                  {zeZnacznikami(tekst)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Wszystkie opinie z Katowic i Chorzowa poza tą, która stoi na pierwszym ekranie.
export function KatowiceOpinie() {
  return (
    <OpinieGrupy
      naglowek="Opinie z Katowic i Chorzowa"
      duza={opinia("Wojtek", "Katowice")}
      male={[opinia("Józek", "Katowice"), opinia("Ewa", "Chorzów"), opinia("Aneta", "Katowice")]}
      tlo="czern"
      uklad="obok"
    >
      <div className="mt-10 grid gap-5 rounded-xl border border-linia-czarna p-6 sm:p-8 lg:mt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:p-10">
        <h3 className="text-[22px] leading-tight lg:text-[36px]">
          Dezynfekcja budynków komunalnych w&nbsp;Katowicach
        </h3>
        <p className="text-lg text-na-czarnym">
          Umowę na dezynfekcję podpisaliśmy w&nbsp;listopadzie 2024 roku. Obejmowała prace po zgonie i&nbsp;po zalaniu
          nieczystościami.
        </p>
      </div>
    </OpinieGrupy>
  );
}

const role = [
  [
    "Najemca",
    "Zakręć wodę, zrób zdjęcia i od razu zawiadom właściciela. Zniszczone rzeczy zostaw do oględzin. Swoje zgłoś ze swojej polisy, jeśli ją masz.",
  ],
  [
    "Właściciel",
    "Zgłoś szkodę w mieszkaniu i zapytaj, czy można już sprzątać. Potem zadzwoń do nas. Ustal z najemcą, kto otworzy drzwi.",
  ],
  [
    "Administrator",
    "Sprawdź mieszkania obok i pod spodem oraz piwnicę. Jeśli ucierpiała klatka albo korytarz, sprzątanie tej części zleca wspólnota.",
  ],
] as const;

export function WroclawNajem() {
  return (
    <section aria-labelledby="najem-h2" className="px-3 sm:px-4">
      <div className="overflow-clip rounded-2xl bg-zielony-ciemny text-white lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,34%)]">
        <div className="px-5 py-14 sm:px-8 sm:py-20 lg:pr-16 lg:pl-[max(32px,calc((100vw-1240px)/2+16px))]">
          <h2 id="najem-h2" className="naglowek-sekcji">
            Zalane mieszkanie na wynajem: co robi najemca, a&nbsp;co właściciel
          </h2>
          <dl className="mt-8 lg:mt-12">
            {role.map(([kto, co]) => (
              <div
                key={kto}
                className="grid gap-2 border-t border-white/20 py-5 sm:grid-cols-[210px_minmax(0,1fr)] sm:gap-8 lg:py-7"
              >
                <dt className="font-display text-[28px] leading-tight font-extrabold tracking-tight">{kto}</dt>
                <dd className="text-lg text-na-zielonym">{bezSierot(co)}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-white/20 pt-6 text-lg">
            Nie wiesz, co zgłosić i&nbsp;w&nbsp;jakiej kolejności? Przeczytaj{" "}
            <Link href="/blog/ubezpieczenie-mieszkania-co-zrobic-przed-sprzataniem" className={LINK}>
              co zrobić przed sprzątaniem
            </Link>
            .
          </p>
        </div>
        <div className="relative max-lg:aspect-[4/3] max-sm:aspect-[3/2]">
          <Image
            src={korytarz}
            alt="Pracownik firmy idzie z opryskiwaczem przez jasny korytarz"
            fill
            sizes="(min-width: 1440px) 860px, (min-width: 1280px) 61vw, (min-width: 1024px) 88vw, (min-width: 768px) 97vw, 96vw"
            placeholder="blur"
            className="object-cover object-[47%_50%]"
          />
        </div>
      </div>
    </section>
  );
}

const kroki = [
  ["Zakręć wodę", "Poproś sąsiada albo administratora o zamknięcie głównego zaworu. Prąd niech wyłączy tylko wtedy, gdy przy rozdzielni jest sucho."],
  ["Poproś o zdjęcia", "Najlepiej każdego pokoju, zanim ktoś zacznie sprzątać. Przydadzą się ubezpieczycielowi i nam do wyceny."],
  ["Zadzwoń do nas", "Powiedz, co widać na zdjęciach, kto ma klucze i czy pod dom da się podjechać."],
] as const;

export function ZakopaneDom() {
  return (
    <section aria-labelledby="dom-h2" className="px-3 sm:px-4">
      <div className="rounded-2xl bg-czern py-11 text-tlo sm:py-20 lg:py-24">
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-16">
            <h2 id="dom-h2" className="naglowek-sekcji">
              Zalało dom, a&nbsp;Ty jesteś daleko
            </h2>
            <p className="max-w-[500px] text-lg text-na-czarnym lg:self-end">
              Wiele domów na Podhalu przez część roku stoi pustych. Pierwsze trzy rzeczy załatwisz przez telefon.
            </p>
          </div>
          <ol className="mt-8 grid gap-5 sm:gap-8 md:grid-cols-3 lg:mt-14 lg:gap-12">
            {kroki.map(([tytul, tekst], i) => (
              <li key={tytul} className="border-t border-linia-czarna pt-5 max-sm:relative max-sm:pl-14">
                <span aria-hidden="true" className="liczby block font-display text-[56px] leading-none font-extrabold text-tlo max-sm:absolute max-sm:top-3 max-sm:left-0 max-sm:text-[44px] lg:text-[64px]">
                  {i + 1}
                </span>
                <h3 className="text-[22px] sm:mt-4 leading-tight lg:text-[28px]">{tytul}</h3>
                <p className="mt-2 text-na-czarnym sm:text-lg">{bezSierot(tekst)}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid overflow-clip rounded-xl bg-zielony-ciemny text-white md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:mt-16">
            <div className="relative max-md:aspect-[4/3] max-sm:aspect-[2/1] md:min-h-[380px]">
              <Image
                src={ciagnik}
                alt="Ciągnik do odśnieżania na przyczepie firmy"
                fill
                sizes="(min-width: 1280px) 490px, (min-width: 768px) 42vw, 100vw"
                placeholder="blur"
                className="object-cover object-[50%_60%]"
              />
            </div>
            <div className="flex flex-col items-start justify-center gap-4 p-6 sm:p-8 lg:p-12">
              <h3 className="text-[28px] leading-tight lg:text-[44px]">Odśnieżanie dachów w&nbsp;Zakopanem</h3>
              <p className="max-w-[460px] text-lg text-na-zielonym">
                Zrzucamy śnieg, usuwamy sople i&nbsp;nawisy. Zadzwoń, gdy na dachu domu lub pensjonatu leży go za
                dużo.
              </p>
              <PrzyciskOdslon href="/odsniezanie-dachow" wariant="jasny">
                Odśnieżanie dachów
              </PrzyciskOdslon>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
