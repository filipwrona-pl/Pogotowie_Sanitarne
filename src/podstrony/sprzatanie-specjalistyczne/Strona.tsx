import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma, grupyUslug } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import bus from "@/zdjecia/auto-bus-firmowy.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, OpinieGrupy, opinia, PraceUslugi, type TrescPrac } from "../CzesciGrup";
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

const PRACE: TrescPrac = {
  naglowek: "Jakie sprzątanie specjalistyczne robimy",
  tlo: "jasne",
  uklad: "kolumny",
  prace: [
    { nazwa: "Sprzątanie po zgonach", opis: "Usuwamy zabrudzone rzeczy, dezynfekujemy pokój i usuwamy zapach.", slug: "sprzatanie-po-zgonie" },
    { nazwa: "Sprzątanie po samobójstwach", opis: "Przyjeżdżamy dyskretnie, gdy służby skończą pracę.", slug: "sprzatanie-po-zgonie" },
    { nazwa: "Sprzątanie po zalaniach", opis: "Zbieramy wodę i muł z mieszkań, piwnic i garaży.", slug: "sprzatanie-po-zalaniu" },
    { nazwa: "Sprzątanie po pożarach", opis: "Usuwamy sadzę i zapach, wynosimy spalone rzeczy.", slug: "sprzatanie-po-pozarze" },
    { nazwa: "Sprzątanie mieszkań po zbieraczach", opis: "Opróżniamy mieszkanie, a dokumenty i pamiątki odkładamy.", slug: "sprzatanie-po-zbieraczach" },
    { nazwa: "Sprzątanie mieszkań zaniedbanych", opis: "Czyścimy i dezynfekujemy pokoje po latach zaniedbań.", slug: "sprzatanie-po-zbieraczach" },
    { nazwa: "Sprzątanie po gołębiach", opis: "Zbieramy odchody z balkonów, parapetów i strychów.", slug: "zabezpieczenie-przed-ptactwem" },
    { nazwa: "Specjalistyczne doczyszczanie", opis: "Mieszkania i lokale, w których brud zbierał się latami.", slug: "specjalistyczne-doczyszczanie" },
  ],
};
export function SprzatanieSpecjalistyczne() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className={`hero-foto hero-foto-jasne [--pod-zdjeciem:442px] mt-3 sm:mt-0 ${s.hero}`}>
        <div className={s.tekst}>
          <Okruszki nazwa={p.nazwa} />
          <h1 id="h1" className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.04] sm:mt-2 sm:text-[52px] lg:text-[44px] xl:text-[64px]">
            {p.h1}
          </h1>
          <p className="mt-4 max-w-[560px] sm:text-lg text-tekst-2">
            {bezSierot(
              "Pogotowie Sanitarne: gdy zwykłe sprzątanie nie wystarcza. Dojeżdżamy do Gliwic, Katowic, Wrocławia i Zakopanego.",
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
      </section>

      <PraceUslugi {...PRACE} />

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
                  {bezSierot("Nie musisz znać nazwy usługi. Opowiedz, co widzisz.")}
                </p>
              </div>
            </Kolejnosc>
          </div>
        </div>
      </section>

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

      <OpinieGrupy
        naglowek="Opinie po sprzątaniu i dezynfekcji"
        duza={opinia("Wojtek", "Katowice")}
        male={[opinia("Kasia", "Warszawa")]}
      />

      <MiastaGrupy
        naglowek="Sprzątanie specjalistyczne w Gliwicach, Katowicach, Wrocławiu i Zakopanem"
        teksty={[
          "Stąd wyjeżdżamy. Sprzątamy też w Zabrzu, Bytomiu, Rudzie Śląskiej i Knurowie.",
          "Po zgonie, zalaniu i pożarze przyjeżdżamy też do Chorzowa, Sosnowca i Tychów.",
          "Sprzątamy mieszkania, domy i lokale, także w Oleśnicy, Oławie i Trzebnicy.",
          "Pracujemy w domach i pensjonatach, także w Kościelisku, Poroninie i Nowym Targu.",
        ]}
        dalej="Mieszkanie jest w innym mieście? Zlecenia przyjmujemy w [całej Polsce](/cala-polska)."
      />

      <PytaniaPodstrony p={p} />
    </>
  );
}
