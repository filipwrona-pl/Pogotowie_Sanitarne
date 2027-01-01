import { Fragment, type ReactNode } from "react";
import Image from "@/components/Zdjecie";
import Link from "next/link";
import { KontaktHero } from "@/components/KontaktHero";
import { auta } from "@/lib/auta";
import { miasta } from "@/lib/dane";
import { podstronyMiast, type PodstronaMiasta } from "@/lib/podstronyMiast";
import { bezSierot } from "@/lib/tekst";
import { OkoliceMiasta, OpiniaHero, OpinieGrupy, PraceUslugi, type TrescPrac } from "@/podstrony/CzesciGrup";
import { trescMiast, uslugiMiasta } from "@/podstrony/miasta";
import { Kontakt } from "./Kontakt";
import { ListaPytan } from "./Pytania";

// Ta sama treść, w każdym mieście inaczej ułożona.
const UKLADY: Record<string, Pick<TrescPrac, "uklad" | "tlo">> = {
  gliwice: { uklad: "obok" },
  katowice: { uklad: "kolumny" },
  wroclaw: { uklad: "obok" },
  zakopane: { uklad: "wiersze" },
};

function Wstep({ tekst }: { tekst: string }) {
  return (
    <>
      <p className="mt-4 max-w-[500px] text-na-zielonym sm:text-lg sm:mt-6 xl:text-[22px] xl:leading-normal">
        {bezSierot(tekst)}
      </p>
      <KontaktHero ciemne className="mt-5 sm:mt-8" />
    </>
  );
}

// Wspólny szkielet podstron miast. `children` to sekcja, którą ma tylko dane miasto.
// `rysunek` to symbol miasta na pierwszym ekranie: wysoki stoi obok tekstu, szeroki (`panorama`) pod nim.
// `dzielnice` to własna sekcja miasta o dojeździe.
export function MiastoStrona({
  m,
  rysunek,
  panorama = false,
  dzielnice,
  children,
}: {
  m: PodstronaMiasta;
  rysunek: ReactNode;
  panorama?: boolean;
  dzielnice: ReactNode;
  children: ReactNode;
}) {
  const inneMiasta = [...podstronyMiast, ...miasta.filter((x) => x.slug === "cala-polska")].filter(
    (x) => x.slug !== m.slug,
  );
  const auto = auta[m.slug];
  const tresc = trescMiast[m.slug];
  const ukladUslug = UKLADY[m.slug];
  const opinia = (
    <OpiniaHero o={tresc.start} ciemne className="mt-4 max-w-[500px] border-t border-white/20 pt-5 sm:mt-6 sm:pt-6" />
  );

  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="hero-kolej relative isolate overflow-clip rounded-2xl bg-zielony-ciemny text-white">
          <div
            className={`wrap hero-rozpusc relative z-10 ${panorama ? "pt-4 sm:pt-10 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16" : "pointer-events-none lg:flex lg:min-h-[min(760px,calc(100svh-132px))] lg:items-center"}`}
          >
            <div
              className={
                panorama ? "hero-rozpusc" : "hero-rozpusc pointer-events-auto pt-4 sm:pt-10 lg:w-[54%] lg:py-14"
              }
            >
              <nav aria-label="Ścieżka" className="text-na-zielonym">
                <Link href="/" className="group inline-flex min-h-11 items-center font-semibold text-white">
                  <span className="podkreslenie">Strona główna</span>
                </Link>
                <span aria-hidden="true" className="mx-2">
                  /
                </span>
                <span aria-current="page">{m.nazwa}</span>
              </nav>
              <h1
                id="h1"
                className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-4 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
              >
                {bezSierot(m.h1)}
              </h1>
              {panorama ? null : (
                <>
                  <Wstep tekst={m.wstep} />
                  {opinia}
                </>
              )}
            </div>
            {panorama ? (
              <>
                <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-[60px]">
                  <Wstep tekst={m.wstep} />
                </div>
                <div className="hero-rozpusc lg:col-start-1 lg:row-start-2">{opinia}</div>
              </>
            ) : null}
          </div>
          {rysunek}
        </div>
      </section>

      <PraceUslugi
        {...uslugiMiasta(m.slug)}
        {...ukladUslug}
        zdjecie={
          <div className={`zdjecie-zoom relative overflow-hidden rounded-xl ${ukladUslug.uklad === "obok" ? "aspect-[16/10] lg:aspect-square" : "aspect-[16/10] lg:aspect-[3/1]"}`}>
            <Image
              src={auto.zdjecie}
              alt="Auto Pogotowia Sanitarnego"
              fill
              sizes={ukladUslug.uklad === "obok" ? "(min-width: 1280px) 860px, (min-width: 1024px) 75vw, 100vw" : "(min-width: 1280px) 1208px, 100vw"}
              placeholder="blur"
              className="object-cover"
              style={{ objectPosition: m.slug === "wroclaw" ? "0 50%" : auto.kadr }}
            />
          </div>
        }
      />

      {tresc.opinie ? <OpinieGrupy {...tresc.opinie} className="pb-3 sm:pb-4" /> : null}

      {children}

      {dzielnice}

      {tresc.okolice ? <OkoliceMiasta {...tresc.okolice} bezDolu /> : null}

      <div className={`wrap grid gap-3 pt-6 pb-11 text-tekst-2 sm:pb-20 sm:text-lg lg:grid-cols-2 lg:gap-16 lg:pb-28 ${tresc.okolice ? "" : "sm:pt-12"}`}>
        <div className="space-y-2">
          <p>{bezSierot(m.okolice.tekst)}</p>
          {m.okolice.biuro ? <p>{bezSierot(m.okolice.biuro)}</p> : null}
        </div>
        <p>
          Pracujemy też tutaj:{" "}
          {inneMiasta.map((x, i) => (
            <Fragment key={x.slug}>
              {i ? " " : ""}
              <span className="whitespace-nowrap">
                <a
                  href={`/${x.slug}`}
                  className="inline-block py-2 font-semibold whitespace-nowrap text-zielony-ciemny underline decoration-1 underline-offset-4 hover:decoration-2 lg:py-0"
                >
                  {x.nazwa}
                </a>
                {i < inneMiasta.length - 1 ? "," : "."}
              </span>
            </Fragment>
          ))}
        </p>
      </div>

      <section aria-labelledby="pytania-h2" className="wrap">
        <div className="border-t border-linia-2 py-11 sm:py-20 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <h2 id="pytania-h2" className="naglowek-sekcji lg:sticky lg:top-28">
                {bezSierot(m.pytania.naglowek)}
              </h2>
            </div>
            <div>
              <ListaPytan lista={m.pytania.lista} />
            </div>
          </div>
        </div>
      </section>

      <Kontakt />
    </>
  );
}
