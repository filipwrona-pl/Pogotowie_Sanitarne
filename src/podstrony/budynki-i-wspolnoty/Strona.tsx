import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { grupyUslug } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import wiezowiec from "@/zdjecia/wiezowiec-z-gory.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { Cytat, MiastaGrupy, OpiniaHero, opinia, OpisyUslug } from "../CzesciGrup";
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

const OPISY: [string, string][] = [
  [
    "zabezpieczenie-przed-ptactwem",
    "Usuwamy odchody gołębi, dezynfekujemy miejsce i zakładamy siatki na balkony, wnęki i podwórka albo kolce na parapety i gzymsy. Sprzątamy też strychy, na których ptaki mieszkały latami.",
  ],
  [
    "czyszczenie-rynien",
    "Wybieramy liście, piasek i gałązki, a zapchane rury spustowe udrażniamy. Do wyższych rynien dojeżdżamy podnośnikiem koszowym.",
  ],
  [
    "mycie-okien-nieotwieranych",
    "Myjemy z zewnątrz okna klatek schodowych, witryny, fasady i świetliki. Niższe szyby myjemy kijem z ziemi, wyższe z podnośnika.",
  ],
  [
    "odsniezanie-dachow",
    "Zdejmujemy śnieg z dachów bloków, hal i sklepów, usuwamy sople i nawisy nad wejściami i chodnikiem. Odśnieżaliśmy też lądowisko dla śmigłowców.",
  ],
  [
    "usuwanie-graffiti",
    "Czyścimy z farby tynk, cegłę i kamień. Sposób dobieramy do ściany, dlatego na początek wyślij zdjęcie z bliska i drugie, na którym widać całą elewację.",
  ],
];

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
                  {bezSierot("Pracujemy dla wspólnot mieszkaniowych, administracji i właścicieli kamienic: od rynien i śniegu na dachu po\u00a0gołębie i graffiti.")}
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

      <OpisyUslug
        naglowek="Pięć usług dla budynków"
        wstep="Zlecenia przyjmujemy od wspólnot i spółdzielni mieszkaniowych, administracji, zarządców i właścicieli kamienic."
        opisy={OPISY}
        uklad="wiersze"
      />

      <section aria-labelledby="lista-h2" className="jasna wrap py-16 sm:py-20 lg:py-28">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="lista-h2" className="naglowek-sekcji">
            {bezSierot("Masz kilka budynków? Wyślij jedną listę")}
          </h2>
          <p className="text-lg text-tekst-2">
            {bezSierot("Wystarczy tabela albo zwykły mail. Dołącz po dwa zdjęcia: cały budynek z ulicy i miejsce, o które chodzi.")}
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
            {bezSierot("Ktoś podrzucił śmieci pod wiatę?")}
          </h2>
          <p className={"mt-5 text-lg text-na-czarnym lg:mt-6 [&_a]:font-semibold [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4"}>
            {zeZnacznikami(
              "Na zdjęciach jest trawnik obok osiedlowej wiaty, zanim przyjechaliśmy i po naszym sprzątaniu. Więcej takich miejsc pokazujemy na stronie o [wywozie odpadów](/wywoz-odpadow).",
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
              "Dla wspólnot mieszkaniowych i zarządców robimy też sprzątanie [po\u00a0zgonie](/sprzatanie-po-zgonie), [po\u00a0zalaniu](/sprzatanie-po-zalaniu) i [po\u00a0pożarze](/sprzatanie-po-pozarze). Jeśli szkodę obejmuje polisa budynku, przeczytaj o [sprzątaniu z ubezpieczenia](/sprzatanie-z-ubezpieczenia). Gdy w piwnicy są myszy albo szczury, robimy [deratyzację](/deratyzacja).",
            )}
          </p>
          <Cytat o={opinia("Ewa", "Chorzów")} className="mt-8" />
        </div>
      </section>

      <MiastaGrupy
        tlo="zielen"
        naglowek="Przyjeżdżamy do budynków w Gliwicach, Katowicach, Wrocławiu i Zakopanem"
        teksty={[
          "Czyścimy rynny, odśnieżamy dachy i usuwamy graffiti. Pracujemy też w Zabrzu, Bytomiu i Rybniku.",
          "Zakładamy siatki i kolce na gołębie, również w Chorzowie, Dąbrowie Górniczej i Mikołowie.",
          "Myjemy okna klatek i witryny oraz czyścimy elewacje, także w Oleśnicy, Oławie i Brzegu Dolnym.",
          "Zimą zdejmujemy śnieg i sople, także w Poroninie, Czarnym Dunajcu i Rabce-Zdroju.",
        ]}
        dalej="Zarządzasz budynkami w kilku miastach? Zapytaj o jeden wspólny zakres, pracujemy w [całej Polsce](/cala-polska)."
      />

      <PytaniaPodstrony p={p} linia={false} />
    </>
  );
}
