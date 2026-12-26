import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { auta } from "@/lib/auta";
import { firma, grupyUslug, miasta } from "@/lib/dane";
import { podstronyMiast, type PodstronaMiasta } from "@/lib/podstronyMiast";
import { bezSierot } from "@/lib/tekst";
import { OkoliceMiasta, OpiniaHero, OpinieGrupy, WiecejOUsludze } from "@/podstrony/CzesciGrup";
import { trescMiast } from "@/podstrony/miasta";
import { Kontakt } from "./Kontakt";
import { MapaOkolic } from "./MapaOkolic";
import { OcenaFixly } from "./OcenaFixly";
import { PrzyciskOdslon } from "./PrzyciskOdslon";
import { ListaPytan } from "./Pytania";

const glowne = [
  ["Sprzątanie po zgonie", "/sprzatanie-po-zgonie"],
  ["Sprzątanie po zalaniu", "/sprzatanie-po-zalaniu"],
  ["Sprzątanie po pożarze", "/sprzatanie-po-pozarze"],
  ["Sprzątanie z ubezpieczenia", "/sprzatanie-z-ubezpieczenia"],
] as const;

const nazwyUslug = new Map(grupyUslug.flatMap((g) => g.uslugi.map((u) => [u.slug, u.nazwa] as const)));

// Wspólny szkielet podstron miast. `children` to sekcja, którą ma tylko dane miasto.
// `uslugi` zastępuje sekcję czterech głównych usług, gdy miasto ma jej własny układ.
// `dzielnice` zastępuje duże nazwy okolicznych miejscowości, gdy miasto ma własną sekcję o dojeździe.
export function MiastoStrona({
  m,
  uslugi,
  dzielnice,
  children,
}: {
  m: PodstronaMiasta;
  uslugi?: ReactNode;
  dzielnice?: ReactNode;
  children: ReactNode;
}) {
  const inneMiasta = [...podstronyMiast, ...miasta.filter((x) => x.slug === "cala-polska")].filter(
    (x) => x.slug !== m.slug,
  );
  const auto = auta[m.slug];
  const tresc = trescMiast[m.slug];

  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="relative isolate overflow-hidden rounded-2xl bg-zielony-ciemny text-white">
          <div className="wrap relative z-10 pointer-events-none lg:flex lg:min-h-[min(760px,calc(100svh-132px))] lg:items-center">
            <div className="pointer-events-auto pt-4 sm:py-10 lg:w-[54%] lg:py-14">
              <nav aria-label="Ścieżka" className="text-mieta-tekst">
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
                className="mt-1 text-[36px] leading-[1.06] sm:mt-4 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
              >
                {bezSierot(m.h1)}
              </h1>
              <p className="mt-4 max-w-[500px] text-lg text-mieta-tekst sm:mt-6 xl:text-[22px] xl:leading-normal">
                {bezSierot(m.wstep)}
              </p>
              <div data-hero-kontakt className="mt-5 flex flex-wrap gap-3 sm:mt-8">
                <PrzyciskOdslon href={firma.telefonHref} className="w-full sm:w-auto">
                  Zadzwoń: <span className="liczby">{firma.telefon}</span>
                </PrzyciskOdslon>
                <PrzyciskOdslon href="#kontakt" wariant="jasny" className="max-sm:hidden!">
                  Poproś o kontakt
                </PrzyciskOdslon>
              </div>
              <p className="mt-3 text-mieta-tekst">{firma.godziny}</p>
              <OcenaFixly className="-mt-1 text-mieta-tekst" />
              <OpiniaHero o={tresc.start} ciemne className="mt-4 max-w-[500px] border-t border-white/20 pt-5 sm:mt-6 sm:pt-6" />
            </div>
          </div>
          <div className="okolice-ramka">
            <MapaOkolic m={m} />
          </div>
        </div>
      </section>

      {uslugi ?? (
        <section aria-labelledby="uslugi-h2" className="py-14 sm:py-20 lg:py-28">
          <div className="wrap">
            <h2 id="uslugi-h2" className="naglowek-sekcji max-w-[820px]">
              {bezSierot(m.uslugi.naglowek)}
            </h2>
            <div className="mt-8 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
              <div className="zdjecie-zoom relative overflow-hidden rounded-xl max-lg:aspect-[16/10] lg:min-h-[460px]">
                <Image
                  src={auto.zdjecie}
                  alt="Auto Pogotowia Sanitarnego"
                  fill
                  sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
                  placeholder="blur"
                  className="object-cover"
                  style={{ objectPosition: m.slug === "wroclaw" ? "0 50%" : auto.kadr }}
                />
              </div>
              <ul className="grid gap-x-10 sm:grid-cols-2 lg:gap-y-6">
                {glowne.map(([nazwa, href], i) => (
                  <li key={href} className="border-t border-linia-2 py-5 lg:pb-0">
                    <h3 className="text-[22px] leading-tight">
                      <a href={href} className="group inline-flex min-h-11 items-center gap-2 text-zielony-ciemny">
                        <span>
                          <span className="podkreslenie">{bezSierot(nazwa)}</span>
                        </span>
                        <ArrowRight aria-hidden="true" className="strzalka size-5 shrink-0" />
                      </a>
                    </h3>
                    <p className="mt-2 text-lg text-tekst-2">{bezSierot(m.uslugi.opisy[i])}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {tresc.opinie ? <OpinieGrupy {...tresc.opinie} className="pb-3 sm:pb-4" /> : null}

      {children}

      {dzielnice}

      {tresc.okolice ? <OkoliceMiasta {...tresc.okolice} /> : null}
      <WiecejOUsludze {...tresc.wiecej} />

      <section
        aria-label={dzielnice ? m.inne.naglowek : undefined}
        aria-labelledby={dzielnice ? undefined : "okolice-h2"}
        className="py-14 sm:py-20 lg:py-28"
      >
        <div className="wrap">
          {dzielnice ? null : (
            <>
              <h2 id="okolice-h2" className="naglowek-sekcji max-w-[900px]">
                {bezSierot(m.okolice.naglowek)}
              </h2>
              <p className="mt-6 font-display text-[28px] leading-[1.25] font-extrabold tracking-tight text-zielony-ciemny sm:text-[36px] lg:mt-10 lg:text-[44px] lg:leading-[1.2]">
                {m.okolice.miejscowosci.map((n, i, a) => (
                  <span key={n}>
                    <span className="whitespace-nowrap">
                      {n}
                      {i < a.length - 1 ? "," : ""}
                    </span>{" "}
                  </span>
                ))}
              </p>
            </>
          )}
          <div className={`grid gap-10 lg:grid-cols-2 lg:gap-16 ${dzielnice ? "" : "mt-6 lg:mt-10"}`}>
            <div className="max-w-[500px] space-y-4 text-lg text-tekst-2">
              {dzielnice ? <h2 className="naglowek-sekcji mb-6 text-czern">{bezSierot(m.inne.naglowek)}</h2> : null}
              <p>{bezSierot(m.okolice.tekst)}</p>
              {m.okolice.biuro ? <p>{bezSierot(m.okolice.biuro)}</p> : null}
              <p>
                Pracujemy też tutaj:{" "}
                {inneMiasta.map((x, i) => (
                  <span key={x.slug}>
                    {i ? ", " : ""}
                    <a
                      href={`/${x.slug}`}
                      className="inline-block py-2 font-semibold whitespace-nowrap text-zielony-ciemny underline decoration-1 underline-offset-4 hover:decoration-2"
                    >
                      {x.nazwa}
                    </a>
                  </span>
                ))}
                .
              </p>
            </div>
            <div>
              {dzielnice ? null : (
                <h3 className="text-[22px] leading-tight lg:text-[28px]">{bezSierot(m.inne.naglowek)}</h3>
              )}
              <ul className={dzielnice ? "text-lg sm:text-[22px]" : "mt-3 grid gap-x-8 sm:grid-cols-2"}>
                {m.inne.slugi.map((s) => (
                  <li key={s} className={dzielnice ? "border-t border-linia-2 py-2 last:border-b" : ""}>
                    <a
                      href={`/${s}`}
                      className="group inline-flex min-h-11 items-center font-semibold text-zielony-ciemny"
                    >
                      <span className="podkreslenie">{nazwyUslug.get(s)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="pytania-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl bg-mieta-tlo py-14 sm:py-20">
          <div className="wrap grid gap-8 lg:min-h-[540px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
            <div className="flex flex-col items-start gap-6 lg:gap-10">
              <div className="flex-1">
                <h2 id="pytania-h2" className="naglowek-sekcji lg:sticky lg:top-28">
                  {bezSierot(m.pytania.naglowek)}
                </h2>
              </div>
              <PrzyciskOdslon href={firma.telefonHref} className="max-md:hidden!">
                Zadzwoń: <span className="liczby">{firma.telefon}</span>
              </PrzyciskOdslon>
            </div>
            <div className="lista-pelna rounded-xl bg-karta px-5 py-3 sm:px-8 sm:py-6 [&>ul]:border-b-0 [&>ul>li:first-child]:border-t-0">
              <ListaPytan lista={m.pytania.lista} />
            </div>
          </div>
        </div>
      </section>

      <Kontakt />
    </>
  );
}
