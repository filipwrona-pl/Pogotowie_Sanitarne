import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { grupyUslug } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import wiezowiec from "@/zdjecia/wiezowiec-z-gory.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { Cytat, MiastaGrupy, OpiniaHero, opinia, PraceUslugi, type TrescPrac } from "../CzesciGrup";
import { ZdjecieEtap } from "../ZdjecieEtap";
import { budynkiIWspolnoty as p } from "./dane";
import { Kamienica } from "./Kamienica";
import { Rok } from "./Rok";
import smieciPo from "./smieci-przy-wiacie-po.jpg";
import smieciPrzed from "./smieci-przy-wiacie-przed.jpg";
import s from "./style.module.css";

const nazwy = Object.fromEntries((grupyUslug.find((g) => g.slug === p.slug)?.uslugi ?? []).map((u) => [u.slug, u.nazwa]));

const KOLUMNY = ["Adres", "Co zrobić", "Wysokość", "Dojazd pod ścianę", "Kto otworzy"];
const BUDYNKI = [
  ["ul. Lipowa 4", "rynny, 3 klatki", "4 piętra", "parking od podwórza", "dozorca"],
  ["ul. Lipowa 6", "rynny i napis przy bramie", "4 piętra", "chodnik, wąski wjazd", "dozorca"],
  ["ul. Szkolna 11", "okna klatki, gołębie na balkonach", "10 pięter", "trawnik", "administracja"],
];

const MAIL = `mailto:biuro@pogotowiesanitarne.pl?subject=${encodeURIComponent("Zapytanie ofertowe: budynki")}&body=${encodeURIComponent(
  `${KOLUMNY.join(" / ")}\n\n1. \n2. \n3. \n\nTermin, do którego czekają Państwo na ofertę: \nTelefon do osoby, która zna budynki: \n`,
)}`;

const PRACE: TrescPrac = {
  naglowek: "Pięć usług dla budynków",
  tlo: "jasne",
  uklad: "wiersze",
  prace: [
    { nazwa: "Zabezpieczanie budynków przed gołębiami", opis: "Usuwamy odchody, zakładamy siatki i kolce.", slug: "zabezpieczenie-przed-ptactwem" },
    { nazwa: "Czyszczenie i udrażnianie rynien", opis: "Wybieramy liście i piasek, udrażniamy rury spustowe.", slug: "czyszczenie-rynien" },
    { nazwa: "Specjalistyczne mycie okien nieotwieranych", opis: "Myjemy okna klatek z zewnątrz, z ziemi albo z podnośnika.", slug: "mycie-okien-nieotwieranych" },
    { nazwa: "Odśnieżanie dachów", opis: "Bloki, hale i sklepy. Usuwamy też sople i nawisy.", slug: "odsniezanie-dachow" },
    { nazwa: "Usuwanie graffiti z elewacji budynków", opis: "Czyścimy tynk, cegłę i kamień.", slug: "usuwanie-graffiti" },
  ],
};

export function BudynkiIWspolnoty() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className={s.wyspa}>
          <Rok
            nazwy={nazwy}
            naglowek={
              <>
                <Okruszki nazwa={p.nazwa} className="text-na-zielonym [&_a]:text-white" />
                <h1 id="h1" className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-3 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]">
                  {bezSierot(p.h1)}
                </h1>
                <p className="mt-4 max-w-[540px] sm:text-lg text-na-zielonym sm:mt-6">
                  {bezSierot("Pracujemy dla wspólnot mieszkaniowych, administracji i właścicieli kamienic. Czyścimy rynny, odśnieżamy dachy, usuwamy graffiti i\u00a0ślady po gołębiach.")}
                </p>
                <KontaktHero ciemne className="mt-5 sm:mt-6" />
                <OpiniaHero o={opinia("Józek", "Katowice")} ciemne className="mt-4 border-t border-white/20 pt-5" />
              </>
            }
          >
            <Kamienica />
          </Rok>
        </div>
      </section>

      <PraceUslugi {...PRACE} />

      <section aria-labelledby="lista-h2" className="jasna wrap py-16 sm:py-20 lg:py-28">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="lista-h2" className="naglowek-sekcji">
            {bezSierot("Masz kilka budynków? Wyślij jedną listę")}
          </h2>
          <p className="text-lg text-tekst-2">
            {bezSierot("Wystarczy tabela albo zwykły mail i po dwa zdjęcia każdego budynku.")}
          </p>
        </div>
        <table className={s.tabela}>
          <caption className="sr-only">Przykład listy budynków do zapytania</caption>
          <thead>
            <tr>
              {KOLUMNY.map((k) => (
                <th key={k} scope="col">
                  {bezSierot(k)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BUDYNKI.map(([adres, ...reszta]) => (
              <tr key={adres}>
                <th scope="row">{adres}</th>
                {reszta.map((t, i) => (
                  <td key={KOLUMNY[i + 1]} data-nazwa={KOLUMNY[i + 1]}>
                    {bezSierot(t)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className={s.zapytanie}>
          <p className="text-lg text-tekst-2">{bezSierot("To przykład. Zapytania ofertowe przyjmujemy pod adresem:")}</p>
          <a href={MAIL} className={s.mail}>
            biuro@<wbr />pogotowiesanitarne.pl
          </a>
        </div>
      </section>

      <section aria-labelledby="podrzucone-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl bg-czern py-11 text-white [--obwodka:#fff] sm:py-20 lg:py-24">
          <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
        <div>
          <h2 id="podrzucone-h2" className="naglowek-sekcji">
            {bezSierot("Śmieci przy wiacie: przed i po")}
          </h2>
          <p className={"mt-5 text-lg text-na-czarnym lg:mt-6 [&_a]:font-semibold [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4"}>
            {zeZnacznikami(
              "Więcej takich miejsc pokazujemy na stronie o [wywozie odpadów](/wywoz-odpadow).",
            )}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          <ZdjecieEtap
            src={smieciPrzed}
            alt="Worki, kartony i folie rozrzucone na trawniku obok wiaty śmietnikowej"
            etap="przed"
            sizes="(min-width: 1240px) 314px, (min-width: 1024px) 25vw, 45vw"
            className="object-[62%_50%]"
          />
          <ZdjecieEtap
            src={smieciPo}
            alt="Trawnik obok tej samej wiaty po zebraniu śmieci"
            etap="po"
            sizes="(min-width: 1240px) 314px, (min-width: 1024px) 25vw, 45vw"
          />
        </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="komunalne-h2" className={`jasna wrap py-11 sm:py-20 lg:py-28 ${s.komunalne}`}>
        <Image
          src={wiezowiec}
          alt="Dwóch pracowników na podestach mocuje siatkę na narożniku wysokiego budynku, w dole ulice miasta"
          placeholder="blur"
          sizes="(min-width: 1280px) 636px, (min-width: 1024px) 50vw, 95vw"
          className={s.komunalneZdjecie}
        />
        <div className={s.proza}>
          <h2 id="komunalne-h2" className="naglowek-sekcji">
            Pracujemy też w&nbsp;budynkach komunalnych
          </h2>
          <p className="mt-6 text-[22px] leading-normal lg:mt-8 lg:text-[28px] lg:leading-[1.35]">
            {bezSierot("Dezynfekujemy tam lokale po zgonach i zalaniach, opróżniamy mieszkania, wywozimy odpady i odśnieżamy dachy.")}
          </p>
          <p className="mt-6 text-lg text-tekst-2">
            {zeZnacznikami(
              "Dla wspólnot i zarządców sprzątamy też [po zgonie](/sprzatanie-po-zgonie), [po zalaniu](/sprzatanie-po-zalaniu) i [po pożarze](/sprzatanie-po-pozarze) oraz robimy [deratyzację](/deratyzacja).",
            )}
          </p>
          <Cytat o={opinia("Ewa", "Chorzów")} className="mt-8" />
        </div>
      </section>

      <MiastaGrupy
        tlo="zielen"
        naglowek="Usługi dla wspólnot w Gliwicach, Katowicach, Wrocławiu i Zakopanem"
        teksty={[
          "Czyścimy rynny, odśnieżamy dachy i usuwamy graffiti. Pracujemy też w Zabrzu, Bytomiu i Rybniku.",
          "Zakładamy siatki i kolce na gołębie, również w Chorzowie, Dąbrowie Górniczej i Mikołowie.",
          "Myjemy nieotwierane okna i usuwamy graffiti z elewacji, także w Oleśnicy, Oławie i Brzegu Dolnym.",
          "Zimą zdejmujemy śnieg i sople, także w Poroninie, Czarnym Dunajcu i Rabce-Zdroju.",
        ]}
        dalej="Pracujemy w [całej Polsce](/cala-polska)."
      />

      <PytaniaPodstrony p={p} linia={false} />
    </>
  );
}
