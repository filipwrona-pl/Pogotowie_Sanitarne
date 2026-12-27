import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import type { ReactNode } from "react";
import Image from "@/components/Zdjecie";
import { ArrowRight } from "lucide-react";
import { ScenaRealizacji } from "@/components/klient/ScenaRealizacji";
import { Wybor } from "@/components/klient/Wybor";
import { grupyUslug, realizacje } from "@/lib/dane";
import type { StaticImageData } from "next/image";
import { naKadr } from "@/lib/naKadr";
import { naStart } from "@/lib/wybor";
import { Suwak } from "./Suwak";

// Ramka ma stałą szerokość i prawie całą wysokość okna, więc na wyższych ekranach zdjęcie jest mocniej
// przycięte po bokach i potrzebuje szerszego pliku.
const rozmiaryKadru = (zdjecie: StaticImageData) =>
  [
    naKadr("(min-width: 2200px) 701px", zdjecie, 0.54),
    naKadr("(min-width: 1800px) 701px", zdjecie, 0.74),
    naKadr("(min-width: 1280px) 701px, 56vw", zdjecie, 0.9),
  ].join(", ");

// Na komputerze sekcja stoi przypięta (lista i opis aktywnej realizacji), a po prawej
// kolejne zdjęcia „Przed” i „Po” wjeżdżają od dołu na poprzednie. Na telefonie jeden suwak i wybór
// realizacji przyciskami z numerami, na tablecie lista suwaków.
export function Realizacje() {
  return (
    <section
      id="realizacje"
      aria-label="Realizacje: przed i po"
      className="tlo-realizacje text-tlo"
    >
      <div>
        {/* Przy ograniczonym ruchu także na komputerze zwykła lista suwaków. */}
        <div className="lg:motion-safe:hidden">
          <Lista />
        </div>
        <div className="hidden lg:motion-safe:block">
          <Scena />
        </div>
      </div>
    </section>
  );
}

function Naglowek({ podpis }: { podpis: string }) {
  return (
    <div>
      <h2 className="naglowek-sekcji">Realizacje: przed i po</h2>
      <p className="mt-4 max-w-[480px] text-lg text-na-czarnym">{podpis}</p>
    </div>
  );
}

function Lista() {
  return (
    <div className="wrap py-16 sm:py-20">
      <Naglowek podpis="Zdjęcia z naszych zleceń. Przesuń suwak, żeby zobaczyć efekt." />
      <WyborNaTelefonie />
      <ul className="mt-10 hidden gap-8 md:grid md:grid-cols-3">
        {realizacje.map((r) => (
          <li key={r.tytul}>
            <Suwak {...r} />
            <h3 className="mt-4 text-[22px]">{r.tytul}</h3>
            <p className="mt-1 text-na-czarnym">{r.opis}</p>
          </li>
        ))}
      </ul>
      <Zacheta />
    </div>
  );
}

// Realizacje leżą jedna na drugiej, więc wysokość jest stała, a zdjęcia pobierają się razem,
// gdy sekcja się zbliża, i zmiana jest natychmiastowa.
function WyborNaTelefonie() {
  const wybor = naStart("0");
  return (
    <Wybor start="0" className="mt-7 md:hidden" data-bez-pojaw>
      <div role="group" aria-label="Wybierz realizację" className="grid grid-cols-3 gap-2">
        {realizacje.map((r, i) => (
          <button
            key={r.tytul}
            type="button"
            {...wybor.opcja(`${i}`)}
            className="h-12 rounded-lg border px-1 font-display text-base font-extrabold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97] border-white/20 text-tlo not-aria-pressed:active:bg-white/10 aria-pressed:border-tlo aria-pressed:bg-tlo aria-pressed:text-czern"
          >
            {r.krotko}
          </button>
        ))}
      </div>
      <div className="mt-3 grid">
        {realizacje.map((r, i) => (
          <div
            key={r.tytul}
            {...wybor.dla(`${i}`)}
            data-wylacz=""
            inert={i > 0}
            className="group [grid-area:1/1] data-jest:z-10"
          >
            {/* Poprzednie zdjęcie znika dopiero, gdy nowe je zakryje, więc nic nie prześwituje. */}
            <div className="opacity-0 transition-opacity delay-300 duration-0 group-data-jest:opacity-100 group-data-jest:delay-0 group-data-jest:duration-300 motion-reduce:transition-none">
              <Suwak {...r} ramka="aspect-[4/5]" />
            </div>
            <div className="opacity-0 transition-opacity duration-100 group-data-jest:opacity-100 group-data-jest:delay-100 group-data-jest:duration-200 motion-reduce:transition-none">
              <h3 className="mt-4 text-[22px]">{r.tytul}</h3>
              <p className="mt-1 text-na-czarnym">{r.opis}</p>
            </div>
          </div>
        ))}
      </div>
    </Wybor>
  );
}

function Zacheta() {
  return (
    <div className="mt-8 md:mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
      <p className="text-lg font-semibold">Masz podobne zlecenie?</p>
      <PrzyciskOdslon href="#kontakt" wariant="jasny" className="w-full sm:w-auto">
        Poproś o kontakt
      </PrzyciskOdslon>
    </div>
  );
}

// Wszystkie zdjęcia po kolei: Przed i Po każdej realizacji.
const nazwaUslugi = (slug: string) =>
  grupyUslug.flatMap((g) => g.uslugi).find((u) => u.slug === slug)?.nazwa ??
  slug;

const kadry = realizacje.flatMap((r, nr) => [
  { nr, zdjecie: r.przed, alt: r.altPrzed, etykieta: "Przed" as const },
  { nr, zdjecie: r.po, alt: r.altPo, etykieta: "Po" as const },
]);

// Przewijanie sceny w % wysokości ekranu: odcinek na każde zdjęcie i postój na ostatnim,
// żeby było je widać w całości, zanim strona pojedzie dalej.
const NA_ZDJECIE = 30;
const POSTOJ = 30;
const DROGA = (kadry.length - 1) * NA_ZDJECIE + POSTOJ;

// Stan sceny: aktywna realizacja i aktywne zdjęcie.
const stan = (k: number) => `nr:${kadry[k].nr} kadr:${k}`;
const scena = naStart(stan(0));

// Treść wszystkich realizacji w jednym miejscu, widać tylko aktywną. Stara znika, zanim
// pojawi się nowa, i nic się nie przesuwa, więc teksty się nie nakładają.
function Warstwy({
  doPrawej = false,
  children,
}: {
  doPrawej?: boolean;
  children: (r: (typeof realizacje)[number], i: number) => ReactNode;
}) {
  return (
    <div className={`grid ${doPrawej ? "justify-items-end" : ""}`}>
      {realizacje.map((r, i) => (
        <div
          key={r.tytul}
          {...scena.dla(`nr:${i}`)}
          data-wylacz=""
          inert={i > 0}
          className="pointer-events-none col-start-1 row-start-1 opacity-0 transition-opacity duration-120 ease-in data-jest:pointer-events-auto data-jest:opacity-100 data-jest:delay-120 data-jest:duration-300 data-jest:ease-out"
        >
          {children(r, i)}
        </div>
      ))}
    </div>
  );
}

function Scena() {
  return (
    <div className="pb-16">
      <div className="wrap pb-4">
        <Naglowek podpis="Zdjęcia z naszych zleceń. Przewiń, żeby zobaczyć każde miejsce przed i po naszej pracy." />
      </div>

      {/* Tor: przy 3 realizacjach razem ok. 1,8 ekranu przewijania. */}
      <ScenaRealizacji postoj={POSTOJ / DROGA} start={stan(0)} style={{ height: `calc(100svh + ${DROGA}svh)` }}>
        <div className="sticky top-0 h-svh pt-28 pb-8">
          <div className="wrap grid h-full w-full grid-cols-[0.8fr_1.2fr] gap-2">
            {/* Karta po lewej: lista u góry, opis aktywnej realizacji na dole. */}
            <div className="flex min-h-0 flex-col rounded-xl bg-white/[0.05] p-8 [@media(max-height:859px)]:p-6">
              <ol className="space-y-0.5 border-b border-white/10 pb-6 [@media(max-height:859px)]:pb-3">
                {realizacje.map((r, i) => (
                  <li key={r.tytul}>
                    <button
                      type="button"
                      data-przewin={i * 2}
                      {...scena.opcja(`nr:${i}`)}
                      className="group relative flex items-center gap-2 py-2 [@media(max-height:999px)]:py-1 [@media(max-height:859px)]:py-0.5 text-left font-display text-[22px] [@media(max-height:859px)]:text-[18px] font-extrabold tracking-tight transition-[opacity,padding] duration-500 ease-[var(--ease-miekki)] pl-0 opacity-45 not-aria-pressed:hover:opacity-80 aria-pressed:pl-5 aria-pressed:text-tlo aria-pressed:opacity-100"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 left-0 h-2 w-3.5 origin-left translate-y-[-50%] scale-x-0 rounded-[2px] bg-tlo transition-[scale] duration-500 ease-[var(--ease-miekki)] group-aria-pressed:scale-x-100"
                      />
                      {r.tytul}
                    </button>
                  </li>
                ))}
              </ol>

              {/* Linie i podpisy wierszy stoją nieruchomo, zmienia się tylko treść. */}
              <div className="mt-auto">
                <Warstwy>
                  {(r) => (
                    <>
                      <h3 className="text-[22px] leading-[1.08] whitespace-nowrap xl:text-[28px]">
                        {r.tytul}
                      </h3>
                      <p className="mt-3 text-lg text-pretty text-na-czarnym">
                        {r.opis}
                      </p>
                    </>
                  )}
                </Warstwy>
                <dl className="mt-6 divide-y divide-white/10 border-y border-white/10 [@media(max-height:859px)]:mt-4">
                  <div className="flex items-center justify-between gap-4 py-3 [@media(max-height:859px)]:py-2">
                    <dt className="text-base text-na-czarnym">Usługa</dt>
                    <dd>
                      <Warstwy doPrawej>
                        {(r) => (
<a
                            href={`/${r.usluga}`}
                            className="group inline-flex items-center gap-1.5 text-[16px] leading-6 font-semibold whitespace-nowrap text-tlo xl:text-base"
                          >
                            <span className="podkreslenie">
                              {nazwaUslugi(r.usluga)}
                            </span>
                            <ArrowRight
                              aria-hidden="true"
                              className="strzalka size-4"
                            />
                          </a>
                        )}
                      </Warstwy>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3 [@media(max-height:859px)]:py-2 [@media(max-height:719px)]:hidden">
                    <dt className="text-base text-na-czarnym">Zdjęcia</dt>
                    <dd>
                      <Warstwy doPrawej>
                        {(r, i) => (
                          <div className="flex gap-2">
{(["przed", "po"] as const).map((etap, e) => {
                            const k = i * 2 + e;
                            return (
                              <button
                                key={etap}
                                type="button"
                                data-przewin={k}
                                {...scena.opcja(`kadr:${k}`)}
                                aria-label={`Pokaż zdjęcie ${etap === "przed" ? "przed" : "po"}: ${r.tytul}`}
                                className={`relative h-16 w-14 [@media(max-height:859px)]:h-12 [@media(max-height:859px)]:w-11 overflow-hidden rounded-md ring-2 ring-offset-2 ring-offset-[#191c1a] transition-[box-shadow,opacity] duration-300 opacity-55 ring-transparent hover:opacity-90 aria-pressed:opacity-100 ${
                                  etap === "po" ? "aria-pressed:ring-zielony-ciemny" : "aria-pressed:ring-white"
                                }`}
                              >
                                <Image
                                  src={r[etap]}
                                  alt=""
                                  fill
                                  sizes={naKadr("56px", r[etap], 0.85)}
                                  placeholder="blur"
                                  className="object-cover"
                                />
                              </button>
                            );
                          })}
                          </div>
                        )}
                      </Warstwy>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 [@media(min-height:1000px)]:mt-6">
                {/* na niskim ekranie sam przycisk, żeby karta się zmieściła */}
                <p className="mb-3 hidden font-semibold [@media(min-height:1000px)]:block">
                  Masz podobne zlecenie?
                </p>
                <PrzyciskOdslon href="#kontakt" wariant="jasny">
                  Poproś o kontakt
                </PrzyciskOdslon>
              </div>
            </div>

            {/* Zdjęcia: wszystkie w jednej ramce, kolejne odsłaniają się od dołu. */}
            <div className="relative min-h-0 overflow-hidden rounded-xl bg-white/5">
              {kadry.map((k, i) => (
                <div
                  key={`${k.nr}-${k.etykieta}`}
                  data-kadr={stan(i)}
                  className="absolute inset-0"
                  style={{
                    clipPath: i === 0 ? undefined : "inset(100% 0 0 0)",
                  }}
                >
                  <Image
                    src={k.zdjecie}
                    alt={k.alt}
                    fill
                    sizes={rozmiaryKadru(k.zdjecie)}
                    placeholder="blur"
                    className="object-cover"
                  />
                  <span
                    className={`absolute bottom-0 left-0 rounded-tr-xl px-5 py-2.5 font-display text-xl font-extrabold tracking-tight ${
                      k.etykieta === "Po"
                        ? "bg-zielony-ciemny text-white"
                        : "bg-white text-czern"
                    }`}
                  >
                    {k.etykieta}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScenaRealizacji>
    </div>
  );
}
