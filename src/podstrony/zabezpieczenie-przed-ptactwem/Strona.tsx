import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { naKadr } from "@/lib/naKadr";
import { bezSierot } from "@/lib/tekst";
import montaz from "@/zdjecia/montaz-siatki-na-balkonie.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, PraceUslugi } from "../CzesciGrup";
import balkonPo from "./balkon-po.jpg";
import balkonPrzed from "./balkon-przed.jpg";
import kolce from "./kolce-na-gzymsie.jpg";
import kolceRynna from "./kolce-pod-rynna.jpg";
import zadaszenie from "./kolce-nad-zadaszeniem.jpg";
import podnosnik from "./kolce-z-podnosnika.jpg";
import siatka from "./siatka-na-balkonie.jpg";
import wneka from "./siatka-na-wnece-bloku.jpg";
import strychBelki from "./strych-belki.jpg";
import strychOdchody from "./strych-odchody.jpg";
import strychPo from "./strych-po.jpg";
import strychSlup from "./strych-po-slup.jpg";
import strychPrzed from "./strych-przed.jpg";
import { ZdjecieEtap } from "../ZdjecieEtap";
import { zabezpieczeniePrzedPtactwem as p } from "./dane";
import { miasta, opiniaNaStart, prace } from "./tresc";
import { Elewacja } from "./Elewacja";
import { Stoi } from "./Golab";
import s from "./style.module.css";

const NASZE = [
  { src: siatka, alt: "Balkon w bloku osłonięty siatką przeciw gołębiom, za nią osiedle zimą", podpis: "Siatka od balustrady po zadaszenie" },
  { src: wneka, alt: "Siatka rozpięta na wnęce bloku z oknami, od góry do daszku", podpis: "Wnęka bloku z oknami" },
  { src: kolce, alt: "Rząd kolców przeciw gołębiom na gzymsie ceglanej kamienicy", podpis: "Kolce na gzymsie kamienicy" },
  { src: kolceRynna, alt: "Dwa rzędy przezroczystych kolców pod rynną nad zadaszeniem", podpis: "Kolce pod rynną" },
];

const STRYCH = [
  { src: strychPrzed, alt: "Strych z krzesłem, rowerem i kartonami pokrytymi odchodami gołębi", kadr: "" },
  { src: strychOdchody, alt: "Gruba warstwa odchodów i piór na podłodze strychu", kadr: "" },
  { src: strychBelki, alt: "Belki pod dachem pokryte odchodami gołębi", kadr: "" },
  { src: strychPo, alt: "Strych z oczyszczoną podłogą z desek i opryskiwaczem pod ścianą", kadr: "object-[30%_60%]" },
  { src: strychSlup, alt: "Ten sam strych od strony drewnianego słupa, podłoga bez odchodów", kadr: "object-[50%_70%]" },
];

const RATUJ = [
  "Załóż maseczkę i gumowe rękawice.",
  "Zwilż odchody wodą i poczekaj, aż\u00a0zmiękną.",
  "Zbierz je do worka i zawiąż go od razu.",
  "Umyj powierzchnię, a potem ręce.",
];

const GNIAZDA = [
  ["Puste gniazdo gołębia", "Można je usunąć bez zezwolenia. Zabieramy je razem z odchodami."],
  ["Są w nim jajka", "Zostaje na miejscu. Lęgu nie wolno zniszczyć, więc z siatką czekamy."],
  ["Są w nim pisklęta", "Nie wolno ruszać gniazda ani odcinać do niego drogi. Wracamy, gdy młode odlecą."],
  [
    "To gniazdo innego ptaka",
    "Zwykle można je usunąć tylko od 16 października do końca lutego. Poza tym terminem potrzebna jest zgoda regionalnej dyrekcji ochrony środowiska.",
  ],
];

export function ZabezpieczeniePrzedPtactwem() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className={s.hero}>
        <div className={`wrap hero-foto hero-foto-jasne [--pod-zdjeciem:512px] ${s.heroUklad}`}>
          <div>
            <Okruszki slug="zabezpieczenie-przed-ptactwem" nazwa="Siatki i kolce na gołębie" className="text-tekst-2" />
            <h1 id="h1" className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-3 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]">
              Zabezpieczenie przed&nbsp;gołębiami
            </h1>
            <p className="mt-4 max-w-[500px] sm:mt-6 sm:text-lg text-tekst-2 xl:text-[22px] xl:leading-normal">
              {bezSierot(
                "Usuwamy odchody gołębi i dezynfekujemy, a potem zakładamy siatkę na balkon albo kolce na parapet i gzyms.",
              )}
            </p>
            <KontaktHero className="mt-5 sm:mt-8" />
            <OpiniaHero o={opiniaNaStart} className="mt-5 border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
          </div>
          <Image
            src={montaz}
            alt="Pracownik w bluzie Pogotowia Sanitarnego mocuje siatkę do balustrady balkonu"
            placeholder="blur"
            preload
            sizes="(min-width: 1240px) 520px, (min-width: 1024px) 44vw, 95vw"
            className={`hero-foto-obraz max-sm:object-[50%_26%]! ${s.heroZdjecie}`}
          />
        </div>
      </section>

      <PraceUslugi {...prace} />

      <section aria-labelledby="miejsca-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="overflow-clip rounded-2xl bg-zielony-ciemny [--obwodka:#fff]">
          <div className={`wrap ${s.budynek}`}>
            <div className={s.budynekNaglowek}>
              <h2 id="miejsca-h2" className="naglowek-sekcji text-white">
                Gdzie siadają u&nbsp;Ciebie gołębie?
              </h2>
              <p className="mt-4 text-lg text-na-zielonym">{bezSierot("Kliknij miejsce na budynku. Pokażemy, czym je zabezpieczyć.")}</p>
            </div>
            <Elewacja />
          </div>
        </div>
      </section>

      <section aria-labelledby="balkon-h2" className="jasna wrap py-11 sm:py-24 lg:py-28">
        <div className="grid grid-cols-2 items-end gap-3 sm:gap-6 lg:grid-cols-12">
          <h2 id="balkon-h2" className="naglowek-sekcji col-span-2 mb-4 lg:col-span-12 lg:mb-8">
            {bezSierot("Siatkę zakładamy dopiero na czysty balkon")}
          </h2>
          <Image
            src={balkonPrzed}
            alt="Balkon z podłogą pokrytą odchodami gołębi, obok łopata i resztki śniegu"
            placeholder="blur"
            sizes="(min-width: 1280px) 376px, (min-width: 1024px) 31vw, 46vw"
            className="aspect-[3/4] w-full rounded-xl object-cover lg:col-span-4"
          />
          <Image
            src={balkonPo}
            alt="Czysty balkon z jasnymi płytkami i metalową balustradą"
            placeholder="blur"
            sizes="(min-width: 1280px) 376px, (min-width: 1024px) 31vw, 46vw"
            className="aspect-[3/4] w-full rounded-xl object-cover lg:col-span-4"
          />
          <div className="col-span-2 mt-4 lg:col-span-4 lg:mt-0 lg:pl-6">
            <p className="text-lg leading-relaxed text-tekst-2">
              {bezSierot(
                "Najpierw zbieramy odchody z podłogi i balustrady, potem myjemy i dezynfekujemy.",
              )}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="sucho-h2" className="px-3 sm:px-4">
        <div className="overflow-clip rounded-2xl wyspa-czern py-11 sm:py-20 lg:py-24">
          <div className="wrap">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 id="sucho-h2" className="naglowek-sekcji">
                  {bezSierot("Jak posprzątać odchody gołębi")}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-tekst-2">
                  {bezSierot(
                    "Nie zamiataj ich na sucho i nie odkurzaj, bo z pyłem wdychasz bakterie i grzyby.",
                  )}
                </p>
              </div>
              <div>
                <p className="text-[22px] font-bold">{bezSierot("Mały zabrudzony parapet umyjesz sam:")}</p>
                <ul className="mt-4 border-b border-linia-2">
                  {RATUJ.map((t) => (
                    <li key={t} className="border-t border-linia-2 py-3.5 text-lg">
                      {bezSierot(t)}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-lg text-tekst-2">{bezSierot("Gdy odchodów jest gruba warstwa albo leżą na strychu, zadzwoń po\u00a0nas.")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="kolce-h2" className="jasna wrap py-11 sm:py-24 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-10">
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:gap-5">
              <Image
                src={podnosnik}
                alt="Pracownicy w koszu podnośnika przy zadaszeniu balkonu na ostatnim piętrze"
                placeholder="blur"
                sizes={naKadr("(min-width: 1280px) 340px, (min-width: 1024px) 28vw, 47vw", podnosnik, 4 / 5)}
                className="aspect-[4/5] w-full rounded-xl object-cover object-[35%_50%]"
              />
              <Image
                src={zadaszenie}
                alt="Zadaszenie balkonu z przezroczystymi kolcami przeciw gołębiom pod rynną"
                placeholder="blur"
                sizes={naKadr("(min-width: 1280px) 340px, (min-width: 1024px) 28vw, 47vw", zadaszenie, 4 / 5)}
                className="aspect-[4/5] w-full rounded-xl object-cover object-right"
              />
            </div>
          </div>
          <div className="lg:order-first lg:col-span-5 lg:pr-8">
            <h2 id="kolce-h2" className="naglowek-sekcji">
              {bezSierot("Kolce i siatki zakładamy też wysoko")}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-tekst-2">
              {bezSierot(
                "Wysokie okna i gzymsy zabezpieczamy z podnośnika koszowego. Cena zależy od piętra i długości balkonu lub gzymsu.",
              )}
            </p>
            <p className={`mt-4 text-lg leading-relaxed text-tekst-2 linki-tekst`}>
              {zeZnacznikami(
                "W tym samym budynku pomożemy też [po zgonie lokatora](/sprzatanie-po-zgonie), [zalaniu piwnicy](/sprzatanie-po-zalaniu) czy [pożarze mieszkania](/sprzatanie-po-pozarze).",
              )}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="nasze-h2" className="jasna wrap pb-11 sm:pb-24 lg:pb-28">
        <h2 id="nasze-h2" className="naglowek-sekcji">
          {bezSierot("Siatki i kolce z naszych zleceń")}
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 lg:mt-12 lg:grid-cols-4 lg:gap-x-6">
          {NASZE.map((z) => (
            <li key={z.podpis}>
              <Image
                src={z.src}
                alt={z.alt}
                placeholder="blur"
                sizes={naKadr("(min-width: 1240px) 280px, (min-width: 1024px) 24vw, 47vw", z.src, 4 / 5)}
                className="aspect-[4/5] w-full rounded-xl object-cover"
              />
              <p className="mt-3 text-tekst-2">{bezSierot(z.podpis)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 border-t border-linia-2 pt-10 sm:mt-14 lg:mt-20 lg:pt-14">
          <h3 className="text-[28px] leading-tight lg:text-[36px]">{bezSierot("Sprzątamy też strychy po gołębiach")}</h3>
          <p className="mt-4 text-lg text-tekst-2">
            {bezSierot("Najpierw wynosimy zabrudzone rzeczy, potem czyścimy podłogę.")}
          </p>
          <div className="mt-6 grid grid-cols-6 gap-3 sm:gap-5 lg:mt-10 lg:gap-6">
            {STRYCH.map((z, i) => (
              <div key={z.alt} className={i < 3 ? "col-span-2" : "col-span-3"}>
                <ZdjecieEtap
                  src={z.src}
                  alt={z.alt}
                  etap={i < 3 ? "przed" : "po"}
                  kadr={i < 3 ? 4 / 5 : 1}
                  sizes={i < 3 ? "(min-width: 1240px) 380px, 32vw" : "(min-width: 1240px) 580px, 48vw"}
                  className={z.kadr}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="gniazdo-h2" className="jasna wrap py-11 sm:py-20 lg:py-28">
        <div className={s.gniazdoGora}>
          <div>
            <h2 id="gniazdo-h2" className="naglowek-sekcji">
              Co wolno zrobić z&nbsp;gniazdem gołębia
            </h2>
            <p className="mt-4 max-w-[36em] text-lg text-tekst-2">
              {bezSierot("Gołąb miejski jest pod częściową ochroną, a jego gniazdo może być zajęte o każdej porze roku.")}
            </p>
          </div>
          <svg viewBox="0 0 150 104" className={s.gniazdo} role="img" aria-label="Rysunek gołębia siedzącego w gnieździe">
            <g transform="translate(18 0)">
              <Stoi />
            </g>
            <path
              className={s.galazki}
              d="M8 78C34 100 112 102 142 76M4 84C36 106 116 106 146 82M16 74C44 98 104 100 136 72M22 92L6 72M46 100L30 78M74 103L92 80M104 100L120 78M128 90L148 70M58 102L78 84M12 88L40 94M96 98L132 86"
            />
          </svg>
        </div>
        <JednoOtwarte start="0" className="zwijane border-b border-linia-2">
          {GNIAZDA.map(([co, tekst], i) => (
            <div key={co} className="grid gap-1.5 border-t border-linia-2 py-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 lg:py-7">
              <Zwijany nr={i} tytul={bezSierot(co)} className="font-sans text-[22px] leading-tight font-bold tracking-normal lg:text-[28px]">
                <p className="text-tekst-2 sm:text-lg">{bezSierot(tekst)}</p>
              </Zwijany>
            </div>
          ))}
        </JednoOtwarte>
        <p className={`mt-4 text-tekst-2 linki-tekst`}>
          Podstawa:{" "}
          <a href="https://eli.gov.pl/eli/DU/2022/2380/ogl" target="_blank" rel="noopener">
            rozporządzenie w&nbsp;sprawie ochrony gatunkowej zwierząt
          </a>
          , Dz.U. 2022 poz. 2380.
        </p>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} linia={false} />
    </>
  );
}
