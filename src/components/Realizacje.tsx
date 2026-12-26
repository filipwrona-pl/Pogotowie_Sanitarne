"use client";

import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { grupyUslug, realizacje } from "@/lib/dane";
import { naKadr } from "@/lib/naKadr";
import { Suwak } from "./Suwak";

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
          <Wybor />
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
  const [aktywna, setAktywna] = useState(0);
  return (
    <div className="mt-7 md:hidden" data-bez-pojaw>
      <div role="group" aria-label="Wybierz realizację" className="grid grid-cols-3 gap-2">
        {realizacje.map((r, i) => (
          <button
            key={r.tytul}
            type="button"
            aria-pressed={i === aktywna}
            onClick={() => setAktywna(i)}
            className={`h-12 rounded-lg border px-1 font-display text-base font-extrabold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97] ${
              i === aktywna
                ? "border-tlo bg-tlo text-czern"
                : "border-white/20 text-tlo active:bg-white/10"
            }`}
          >
            {r.krotko}
          </button>
        ))}
      </div>
      <div className="mt-3 grid">
        {realizacje.map((r, i) => {
          const ta = i === aktywna;
          return (
            <div
              key={r.tytul}
              inert={!ta}
              className={`[grid-area:1/1] ${ta ? "z-10" : ""}`}
            >
              {/* Poprzednie zdjęcie znika dopiero, gdy nowe je zakryje, więc nic nie prześwituje. */}
              <div
                className={`transition-opacity motion-reduce:transition-none ${
                  ta ? "opacity-100 duration-300" : "opacity-0 delay-300 duration-0"
                }`}
              >
                <Suwak {...r} ramka="aspect-[4/5]" />
              </div>
              <div
                className={`transition-opacity motion-reduce:transition-none ${
                  ta ? "opacity-100 delay-100 duration-200" : "opacity-0 duration-100"
                }`}
              >
                <h3 className="mt-4 text-[22px]">{r.tytul}</h3>
                <p className="mt-1 text-na-czarnym">{r.opis}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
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
// Ile zdjęć odsłona może być najwyżej za przewijaniem.
const MAX_OPOZNIENIE = 0.6;

// Treść wszystkich realizacji w jednym miejscu, widać tylko aktywną. Stara znika, zanim
// pojawi się nowa, i nic się nie przesuwa, więc teksty się nie nakładają.
function Warstwy({
  aktywna,
  doPrawej = false,
  children,
}: {
  aktywna: number;
  doPrawej?: boolean;
  children: (r: (typeof realizacje)[number], i: number) => ReactNode;
}) {
  return (
    <div className={`grid ${doPrawej ? "justify-items-end" : ""}`}>
      {realizacje.map((r, i) => (
        <div
          key={r.tytul}
          aria-hidden={i !== aktywna}
          inert={i !== aktywna}
          className={`col-start-1 row-start-1 transition-opacity ${
            i === aktywna
              ? "opacity-100 delay-120 duration-300 ease-out"
              : "pointer-events-none opacity-0 duration-120 ease-in"
          }`}
        >
          {children(r, i)}
        </div>
      ))}
    </div>
  );
}

// Droga przewijania, na której odsłaniają się zdjęcia (bez postoju na końcu).
const zakresZdjec = (tor: HTMLElement, n: number) =>
  ((tor.offsetHeight - window.innerHeight) * n * NA_ZDJECIE) /
  (n * NA_ZDJECIE + POSTOJ);

function Wybor() {
  const [kadr, setKadr] = useState(0);
  const aktywna = kadry[kadr].nr;
  const tor = useRef<HTMLDivElement>(null);
  const zdjecia = useRef<(HTMLDivElement | null)[]>([]);

  // Scena przypięta: blok stoi,
  // a każde kolejne zdjęcie odsłania się od dołu na poprzednim. Zdjęcia się nie
  // przesuwają, jedzie tylko krawędź odsłony (clip-path), równo z przewijaniem.
  useEffect(() => {
    const el = tor.current;
    if (!el) return;
    let klatka = 0;
    let teraz = Number.NaN;
    let poprzedniCzas = 0;
    let ostatniaAktywna = -1;
    // Prawie liniowo, tylko z miękkim początkiem i końcem.
    const krzywa = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;
    // Liczba zdjęć liczona na bieżąco z elementów na stronie.
    const ostatnie = () => Math.max(1, zdjecia.current.filter(Boolean).length - 1);
    const rysuj = (p: number) => {
      zdjecia.current.forEach((z, k) => {
        if (!z || k === 0) return;
        const t = krzywa(Math.min(1, Math.max(0, (p - (k - 1)) / 0.9)));
        z.style.clipPath = `inset(${((1 - t) * 100).toFixed(3)}% 0 0 0)`;
      });
      const nr = Math.min(ostatnie(), Math.round(p));
      if (nr !== ostatniaAktywna) {
        ostatniaAktywna = nr;
        setKadr(nr);
      }
    };
    const licz = () => {
      klatka = 0;
      const n = ostatnie();
      const zakres = zakresZdjec(el, n);
      const cel =
        Math.min(1, Math.max(0, -el.getBoundingClientRect().top / zakres)) *
        n;
      // Bezwładność: odsłona dogania przewinięcie, więc kółko myszy nie szarpie.
      // Liczona z czasu, więc działa tak samo przy każdej liczbie klatek na sekundę.
      const czas = performance.now();
      const dt = Math.min(64, czas - poprzedniCzas);
      poprzedniCzas = czas;
      teraz = Number.isNaN(teraz)
        ? cel
        : teraz + (cel - teraz) * (1 - Math.exp(-dt / 160));
      teraz = Math.min(cel + MAX_OPOZNIENIE, Math.max(cel - MAX_OPOZNIENIE, teraz));
      if (Math.abs(cel - teraz) < 0.0005) teraz = cel;
      else klatka = requestAnimationFrame(licz);
      rysuj(teraz);
    };
    const naPrzewijanie = () => {
      if (klatka) return;
      poprzedniCzas = performance.now();
      klatka = requestAnimationFrame(licz);
    };
    licz();
    window.addEventListener("scroll", naPrzewijanie, { passive: true });
    window.addEventListener("resize", naPrzewijanie);
    return () => {
      cancelAnimationFrame(klatka);
      window.removeEventListener("scroll", naPrzewijanie);
      window.removeEventListener("resize", naPrzewijanie);
    };
  }, []);

  const przewin = (k: number) => {
    const el = tor.current;
    if (!el) return;
    const zakres = zakresZdjec(el, kadry.length - 1);
    const gora = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: gora + (k / (kadry.length - 1)) * zakres + 2,
      behavior: "smooth",
    });
  };

  return (
    <div className="pb-16">
      <div className="wrap pb-4">
        <Naglowek podpis="Zdjęcia z naszych zleceń. Przewiń, żeby zobaczyć każde miejsce przed i po naszej pracy." />
      </div>

      {/* Tor: przy 3 realizacjach razem ok. 1,8 ekranu przewijania. */}
      <div
        ref={tor}
        style={{ height: `calc(100svh + ${(kadry.length - 1) * NA_ZDJECIE + POSTOJ}svh)` }}
      >
        <div className="sticky top-0 h-svh pt-28 pb-8">
          <div className="wrap grid h-full w-full grid-cols-[0.8fr_1.2fr] gap-2">
            {/* Karta po lewej: lista u góry, opis aktywnej realizacji na dole. */}
            <div className="flex min-h-0 flex-col rounded-xl bg-white/[0.05] p-8 [@media(max-height:859px)]:p-6">
              <ol className="space-y-0.5 border-b border-white/10 pb-6 [@media(max-height:859px)]:pb-3">
                {realizacje.map((r, i) => (
                  <li key={r.tytul}>
                    <button
                      type="button"
                      onClick={() => przewin(i * 2)}
                      aria-current={i === aktywna ? "true" : undefined}
                      className={`relative flex items-center gap-2 py-2 [@media(max-height:999px)]:py-1 [@media(max-height:859px)]:py-0.5 text-left font-display text-[22px] [@media(max-height:859px)]:text-[18px] font-extrabold tracking-tight transition-[opacity,padding] duration-500 ease-[var(--ease-miekki)] ${
                        i === aktywna
                          ? "pl-5 text-tlo opacity-100"
                          : "pl-0 opacity-45 hover:opacity-80"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 left-0 h-2 w-3.5 origin-left -translate-y-1/2 rounded-[2px] bg-zielony-na-czarnym transition-transform duration-500 ease-[var(--ease-miekki)]"
                        style={{
                          transform: `translateY(-50%) scaleX(${i === aktywna ? 1 : 0})`,
                        }}
                      />
                      {r.tytul}
                    </button>
                  </li>
                ))}
              </ol>

              {/* Linie i podpisy wierszy stoją nieruchomo, zmienia się tylko treść. */}
              <div className="mt-auto">
                <Warstwy aktywna={aktywna}>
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
                      <Warstwy aktywna={aktywna} doPrawej>
                        {(r) => (
<a
                            href={`/${r.usluga}`}
                            className="group inline-flex items-center gap-1.5 text-[16px] leading-6 font-semibold whitespace-nowrap text-zielony-na-czarnym xl:text-base"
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
                      <Warstwy aktywna={aktywna} doPrawej>
                        {(r, i) => (
                          <div className="flex gap-2">
{(["przed", "po"] as const).map((etap, e) => {
                            const k = i * 2 + e;
                            const wl = k === kadr;
                            return (
                              <button
                                key={etap}
                                type="button"
                                onClick={() => przewin(k)}
                                aria-pressed={wl}
                                aria-label={`Pokaż zdjęcie ${etap === "przed" ? "przed" : "po"}: ${r.tytul}`}
                                className={`relative h-16 w-14 [@media(max-height:859px)]:h-12 [@media(max-height:859px)]:w-11 overflow-hidden rounded-md ring-2 ring-offset-2 ring-offset-[#191c1a] transition-[box-shadow,opacity] duration-300 ${
                                  wl
                                    ? etap === "po"
                                      ? "ring-zielony opacity-100"
                                      : "ring-white opacity-100"
                                    : "ring-transparent opacity-55 hover:opacity-90"
                                }`}
                              >
                                <Image
                                  src={r[etap]}
                                  alt=""
                                  fill
                                  sizes={naKadr("56px", r[etap], 0.85)}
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
                  ref={(el) => {
                    zdjecia.current[i] = el;
                  }}
                  className="absolute inset-0"
                  style={{
                    clipPath: i === 0 ? undefined : "inset(100% 0 0 0)",
                  }}
                >
                  <Image
                    src={k.zdjecie}
                    alt={k.alt}
                    fill
                    sizes={naKadr("(min-width: 1280px) 720px, 58vw", k.zdjecie, 0.8)}
                    placeholder="blur"
                    className="object-cover"
                  />
                  <span
                    className={`absolute bottom-0 left-0 rounded-tr-xl px-5 py-2.5 font-display text-xl font-extrabold tracking-tight ${
                      k.etykieta === "Po"
                        ? "bg-zielony text-white"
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
      </div>
    </div>
  );
}
