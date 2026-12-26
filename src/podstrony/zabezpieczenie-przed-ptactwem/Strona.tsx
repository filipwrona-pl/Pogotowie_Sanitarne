import Image from "next/image";
import { Suwak } from "@/components/Suwak";
import { ZdjecieNagle } from "@/components/ZdjecieNagle";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { realizacje } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import montaz from "@/zdjecia/montaz-siatki-na-balkonie.jpg";
import { KontaktHero, Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, OpinieGrupy, WiecejOUsludze } from "../CzesciGrup";
import balkonPo from "./balkon-po.jpg";
import balkonPrzed from "./balkon-przed.jpg";
import kolce from "./kolce-na-gzymsie.jpg";
import kolceRynna from "./kolce-pod-rynna.jpg";
import balkonDzien from "./siatka-balkon-dzien.jpg";
import balkonWieczor from "./siatka-balkon-wieczor.jpg";
import siatka from "./siatka-na-balkonie.jpg";
import wneka from "./siatka-na-wnece-bloku.jpg";
import strychPo from "./strych-po.jpg";
import strychPrzed from "./strych-przed.jpg";
import { ZdjecieEtap } from "../ZdjecieEtap";
import { zabezpieczeniePrzedPtactwem as p } from "./dane";
import { miasta, opinie, opiniaNaStart, wiecej } from "./tresc";
import { Elewacja } from "./Elewacja";
import { Stoi } from "./Golab";
import s from "./style.module.css";

const parapet = realizacje.find((r) => r.usluga === p.slug);

const NASZE = [
  { src: wneka, alt: "Siatka rozpięta na wnęce bloku z oknami, od góry do daszku", podpis: "Wnęka bloku z oknami" },
  { src: balkonDzien, alt: "Balkon z grafitową balustradą osłonięty cienką siatką, za nim drzewa", podpis: "Balkon z cienką siatką" },
  { src: balkonWieczor, alt: "Balkon osłonięty białą siatką od balustrady po sufit, wieczorem", podpis: "Siatka od balustrady po sufit" },
  { src: kolceRynna, alt: "Dwa rzędy przezroczystych kolców pod rynną nad zadaszeniem", podpis: "Kolce pod rynną" },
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
    "Z budynku można je zwykle usunąć tylko od 16 października do końca lutego. W innym terminie potrzebna jest zgoda regionalnej dyrekcji ochrony środowiska.",
  ],
];

export function ZabezpieczeniePrzedPtactwem() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className={s.hero}>
        <div className="wrap">
          <Okruszki slug="zabezpieczenie-przed-ptactwem" nazwa="Siatki i kolce na gołębie" className="text-tekst-2" />
          <h1 id="h1" className={s.tytul}>
            Zabezpieczenie <br />
            przed gołębiami
          </h1>
        </div>
        <div className="wrap grid gap-6 pt-5 sm:pt-8 lg:pt-14 xl:grid-cols-[minmax(0,1fr)_540px] xl:gap-16">
          <p className="max-w-[34em] text-lg leading-relaxed text-tekst-2 lg:text-[22px]">
            {bezSierot(
              "Zabezpieczenie przed gołębiami zaczynamy od czyszczenia. Usuwamy odchody, dezynfekujemy, a potem zakładamy siatkę na balkon albo kolce na parapet i gzyms.",
            )}
          </p>
          <div>
            <KontaktHero />
            <OpiniaHero o={opiniaNaStart} className="mt-5 border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
          </div>
        </div>
      </section>

      <section aria-labelledby="miejsca-h2" className="px-3 sm:px-4">
        <div className="overflow-hidden rounded-2xl bg-zielony-ciemny [--obwodka:#fff]">
          <div className={`wrap ${s.budynek}`}>
            <div className={s.budynekNaglowek}>
              <h2 id="miejsca-h2" className="naglowek-sekcji text-white">
                Gdzie siadają u&nbsp;Ciebie gołębie?
              </h2>
              <p className="mt-4 text-lg text-mieta-tekst">{bezSierot("Kliknij miejsce na budynku. Pokażemy, czym je zabezpieczyć.")}</p>
            </div>
            <Elewacja />
          </div>
        </div>
      </section>

      <section aria-labelledby="balkon-h2" className="wrap py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)] items-end gap-3 sm:gap-6 lg:grid-cols-12">
          <h2 id="balkon-h2" className="naglowek-sekcji col-span-2 mb-4 lg:col-span-12 lg:mb-8">
            {bezSierot("Siatkę zakładamy dopiero na czysty balkon")}
          </h2>
          <Image
            src={balkonPrzed}
            alt="Balkon z podłogą pokrytą odchodami gołębi, obok łopata i resztki śniegu"
            placeholder="blur"
            sizes="(min-width: 1024px) 280px, 42vw"
            className="rounded-xl lg:col-span-3"
          />
          <Image
            src={balkonPo}
            alt="Czysty balkon z jasnymi płytkami i metalową balustradą"
            placeholder="blur"
            sizes="(min-width: 1024px) 480px, 58vw"
            className="rounded-xl lg:col-span-5"
          />
          <div className="col-span-2 mt-4 lg:col-span-4 lg:mt-0 lg:pl-6">
            <p className="text-lg leading-relaxed text-tekst-2">
              {bezSierot(
                "Pod warstwą odchodów niszczą się płytki i fugi, a zapach wchodzi do mieszkania. Dlatego przy sprzątaniu po gołębiach najpierw zbieramy wszystko z podłogi i balustrady, potem myjemy i dezynfekujemy.",
              )}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="sucho-h2" className="px-3 sm:px-4">
        <div className="overflow-hidden rounded-2xl bg-mieta-tlo py-14 sm:py-20 lg:py-24">
          <div className="wrap">
            <p className={s.wielki}>
              Nie na <span className="whitespace-nowrap">sucho.</span>
            </p>
            <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
              <div>
                <h2 id="sucho-h2" className="naglowek-sekcji">
                  {bezSierot("Zanim sięgniesz po miotłę")}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-tekst-2">
                  {bezSierot(
                    "Wyschnięte odchody kruszą się pod miotłą i pylą. Z pyłem wdychasz bakterie i grzyby, które w nich są. Domowy odkurzacz rozdmucha go po mieszkaniu.",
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

      <section aria-labelledby="kolce-h2" className="wrap py-16 sm:py-24 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-10">
          {parapet && (
            <div className="lg:col-span-7">
              <Suwak
                przed={parapet.przed}
                po={parapet.po}
                altPrzed={parapet.altPrzed}
                altPo={parapet.altPo}
                tytul="parapet z odchodami i parapet z kolcami"
                ramka="aspect-[4/3]"
                rozmiary="(min-width: 1024px) 680px, 100vw"
              />
            </div>
          )}
          <div className="lg:order-first lg:col-span-5 lg:pr-8">
            <h2 id="kolce-h2" className="naglowek-sekcji">
              {bezSierot("Kolce i siatki zakładamy też wysoko")}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-tekst-2">
              {bezSierot(
                "Na tym zdjęciu wystarczyło umyć parapet i założyć kolce. Wysokie okna, gzymsy i osiatkowanie budynku robimy z własnego podnośnika koszowego.",
              )}
            </p>
          </div>
          <ZdjecieNagle kat={-2} className="max-lg:mx-auto max-lg:w-[72%] lg:col-span-4 lg:-mt-44">
            <Image
              src={montaz}
              alt="Pracownik w bluzie Pogotowia Sanitarnego mocuje siatkę do balustrady balkonu"
              placeholder="blur"
              sizes="(min-width: 1024px) 380px, 72vw"
              className="rounded-xl"
            />
          </ZdjecieNagle>
          <div className={`self-center text-lg leading-relaxed lg:col-span-6 lg:col-start-7 ${s.tekstLinki}`}>
            <p className="text-[22px] leading-snug font-bold lg:text-[28px]">
              {bezSierot("Przez telefon powiedz, które to piętro, jak długi jest balkon lub gzyms i czy widać gniazdo.")}
            </p>
            <p className="mt-5 text-tekst-2">
              {zeZnacznikami(
                "Siatki i kolce zakładamy u właścicieli mieszkań, we wspólnotach i dla zarządców budynków.",
              )}
            </p>
            <p className="mt-4 text-tekst-2">
              {zeZnacznikami(
                "W tym samym budynku pomożemy też [po zgonie lokatora](/sprzatanie-po-zgonie), [zalaniu piwnicy](/sprzatanie-po-zalaniu) czy [pożarze mieszkania](/sprzatanie-po-pozarze), także przy [szkodzie z polisy](/sprzatanie-z-ubezpieczenia).",
              )}
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:col-span-12 lg:mt-6">
            <figure className="flex flex-col">
              <Image
                src={siatka}
                alt="Balkon w bloku osłonięty siatką przeciw gołębiom, za nią osiedle zimą"
                placeholder="blur"
                sizes="(min-width: 1240px) 680px, (min-width: 640px) 58vw, 100vw"
                className="aspect-[4/3] w-full rounded-xl object-cover object-[50%_55%] sm:aspect-auto sm:h-[420px] lg:h-[560px]"
              />
              <figcaption className="mt-3 text-tekst-2">{bezSierot("Siatka osłania balkon od balustrady po zadaszenie.")}</figcaption>
            </figure>
            <figure className="flex flex-col">
              <Image
                src={kolce}
                alt="Rząd kolców przeciw gołębiom na gzymsie ceglanej kamienicy"
                placeholder="blur"
                sizes="(min-width: 1240px) 480px, (min-width: 640px) 42vw, 100vw"
                className="aspect-[4/3] w-full rounded-xl object-cover object-[50%_70%] sm:aspect-auto sm:h-[420px] lg:h-[560px]"
              />
              <figcaption className="mt-3 text-tekst-2">{bezSierot("Kolce na gzymsie ceglanej kamienicy.")}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <OpinieGrupy {...opinie} />

      <section aria-labelledby="nasze-h2" className="wrap pt-16 sm:pt-24 lg:pt-28 pb-16 sm:pb-24 lg:pb-28">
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
                sizes="(min-width: 1240px) 340px, (min-width: 1024px) 28vw, 60vw"
                className="aspect-[3/4] w-full rounded-xl object-cover"
              />
              <p className="mt-3 text-tekst-2">{bezSierot(z.podpis)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14 grid gap-7 border-t border-linia-2 pt-10 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center lg:gap-16 lg:pt-14">
          <div>
            <h3 className="text-[28px] leading-tight lg:text-[36px]">{bezSierot("Sprzątamy też strychy po gołębiach")}</h3>
            <p className="mt-4 text-lg text-tekst-2">
              {bezSierot("Odchody leżą na deskach i na wszystkim, co ktoś zostawił. Najpierw wynosimy zabrudzone rzeczy, potem czyścimy podłogę.")}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <ZdjecieEtap
              src={strychPrzed}
              alt="Strych z krzesłem, rowerem i kartonami pokrytymi odchodami gołębi"
              etap="przed"
              napis="Przed sprzątaniem"
              sizes="(min-width: 1240px) 360px, (min-width: 1024px) 30vw, 50vw"
            />
            <ZdjecieEtap
              src={strychPo}
              alt="Pusty strych z oczyszczoną podłogą z desek i opryskiwaczem pod ścianą"
              etap="po"
              napis="Po sprzątaniu"
              sizes="(min-width: 1240px) 360px, (min-width: 1024px) 30vw, 50vw"
              className="object-[30%_50%]"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="gniazdo-h2" className="wrap pb-16 sm:pb-24 lg:pb-28">
        <div className={s.gniazdoGora}>
          <div>
            <h2 id="gniazdo-h2" className="naglowek-sekcji">
              Widzisz gniazdo? Najpierw zadzwoń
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
        <dl className="border-b border-linia-2">
          {GNIAZDA.map(([co, tekst]) => (
            <div key={co} className="grid gap-1.5 border-t border-linia-2 py-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 lg:py-7">
              <dt className="text-[22px] leading-tight font-bold lg:text-[28px]">{bezSierot(co)}</dt>
              <dd className="text-lg text-tekst-2">{bezSierot(tekst)}</dd>
            </div>
          ))}
        </dl>
        <p className={`mt-4 text-tekst-2 ${s.tekstLinki}`}>
          Podstawa:{" "}
          <a href="https://eli.gov.pl/eli/DU/2022/2380/ogl" target="_blank" rel="noopener">
            rozporządzenie w&nbsp;sprawie ochrony gatunkowej zwierząt
          </a>
          , Dz.U. 2022 poz. 2380.
        </p>
      </section>

      <WiecejOUsludze {...wiecej} />

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} />
    </>
  );
}
