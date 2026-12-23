"use client";

import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image, { type StaticImageData } from "next/image";
import { firma, miasta } from "@/lib/dane";
import autoBus from "@/zdjecia/auto-bus-firmowy.jpg";
import autoDostawcze from "@/zdjecia/auto-dostawcze.jpg";
import autoPodnosnik from "@/zdjecia/auto-podnosnik.jpg";
import autoBiale from "@/zdjecia/auto-biale.jpg";
import autoWywrotka from "@/zdjecia/auto-wywrotka.jpg";
import { MapaRozciagnieta } from "./MapaRozciagnieta";

// Mapa na całą górę sekcji, cały dół to karty lokalizacji.
// Bez słowa „oddział”: biura nie przyjmują klientów, to firma przyjeżdża.

// Na kartach auta firmy, a nie zlecenia: zdjęcie nie udaje, że zrobiono je w danym mieście.
const auta: Record<string, { zdjecie: StaticImageData; kadr: string }> = {
  gliwice: { zdjecie: autoBus, kadr: "50% 45%" },
  katowice: { zdjecie: autoDostawcze, kadr: "50% 50%" },
  wroclaw: { zdjecie: autoBiale, kadr: "50% 50%" },
  zakopane: { zdjecie: autoPodnosnik, kadr: "50% 60%" },
  "cala-polska": { zdjecie: autoWywrotka, kadr: "50% 32%" },
};

// Mapa rusza dopiero, gdy kursor zatrzyma się na karcie. Przy szybkim przejeździe przez rząd stoi.
const POSTOJ_MAPY = 90;

export function Obszar() {
  // Mapa przybliża się do miasta wskazanego na karcie. Wraca dopiero po zjechaniu z całego rzędu,
  // żeby w przerwach między kartami nie skakała.
  const [aktywne, setAktywne] = useState<string | null>(null);
  const [naMapie, setNaMapie] = useState<string | null>(null);
  const lista = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setNaMapie(aktywne), POSTOJ_MAPY);
    return () => clearTimeout(t);
  }, [aktywne]);

  // Zamknięte zdjęcie jest przycięte do zera, więc leniwe wczytywanie ruszałoby dopiero po najechaniu.
  // Pobieramy je, gdy sekcja się zbliża, i tylko tam, gdzie jest kursor.
  useEffect(() => {
    const ul = lista.current;
    if (!ul || !window.matchMedia("(hover: hover)").matches) return;
    const obserwator = new IntersectionObserver(
      ([wpis]) => {
        if (!wpis.isIntersecting) return;
        obserwator.disconnect();
        ul.querySelectorAll("img").forEach((img) => {
          img.loading = "eager";
          img.decode().catch(() => {});
        });
      },
      { rootMargin: "1000px 0px" },
    );
    obserwator.observe(ul);
    return () => obserwator.disconnect();
  }, []);

  // Zdjęcie otwiera się kołem od miejsca, w którym kursor wszedł na kartę.
  const wejscie = (e: PointerEvent<HTMLAnchorElement>, nazwa: string) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--kx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--ky", `${e.clientY - r.top}px`);
    setAktywne(nazwa);
  };

  return (
    <section
      id="obszar"
      aria-labelledby="obszar-h2"
      className="px-3 py-3 sm:px-4 sm:py-4"
    >
      <div className="relative isolate overflow-hidden rounded-2xl bg-zielony-ciemny text-white">
        {/* Od 1024 px tekst stoi w jednej linii z nazwami na kartach (33 px = odstęp + obwódka + wnętrze karty):
            nagłówek, opis i przycisk to jeden blok tuż nad kartami. */}
        <div className="pointer-events-none relative z-10 px-5 pt-16 sm:px-8 lg:flex lg:h-[540px] lg:flex-col lg:justify-end lg:px-[33px] lg:pt-0 lg:pb-10">
          <div className="pointer-events-auto lg:max-w-[360px] xl:max-w-[430px]">
            <h2 id="obszar-h2" className="naglowek-sekcji">
              Gdzie działamy
            </h2>
            <p className="mt-5 max-w-[460px] text-lg text-mieta-tekst">
              W&nbsp;Gliwicach, Katowicach, Wrocławiu i&nbsp;Zakopanem
              sprzątamy po zgonach, zalaniach i&nbsp;pożarach, także
              z&nbsp;ubezpieczenia. Przyjeżdżamy też do innych miast
              w&nbsp;Polsce.
            </p>
            <PrzyciskOdslon
              href={firma.telefonHref}
              className="mt-8 w-full sm:w-auto"
            >
              <span className="hidden sm:inline">Zapytaj o dojazd: </span>
              <span className="sm:hidden">Zadzwoń: </span>
              <span className="liczby">{firma.telefon}</span>
            </PrzyciskOdslon>
          </div>
        </div>

        <div className="relative h-[350px] sm:h-[440px] max-lg:overflow-hidden max-lg:[mask-image:linear-gradient(to_bottom,transparent,black_56px)] lg:absolute lg:inset-x-0 lg:top-0 lg:h-[540px]">
          <MapaRozciagnieta aktywne={naMapie} />
        </div>

        <ul
          ref={lista}
          onPointerLeave={() => setAktywne(null)}
          className="relative z-10 grid grid-cols-2 gap-2 p-2 sm:p-3 lg:grid-cols-5"
        >
          {miasta.map((m) => {
            const ten = aktywne === m.nazwa;
            const polska = m.slug === "cala-polska";
            const auto = auta[m.slug];
            return (
              <li key={m.slug} className={polska ? "col-span-2 lg:col-span-1" : ""}>
                <a
                  href={`/${m.slug}`}
                  onPointerEnter={(e) => wejscie(e, m.nazwa)}
                  onFocus={() => setAktywne(m.nazwa)}
                  onBlur={() => setAktywne(null)}
                  className={`group relative flex h-28 items-end overflow-hidden rounded-xl border border-white/10 bg-[#175d34] p-4 lg:h-[220px] lg:p-5 ${
                    polska ? "max-lg:h-24" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`karta-auto ${ten ? "karta-auto-widac" : ""}`}
                  >
                    <Image
                      src={auto.zdjecie}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 20vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: auto.kadr }}
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-czern/85 via-czern/25 to-transparent" />
                  </span>
                  <h3 className="relative font-display text-[22px] leading-none font-extrabold tracking-tight whitespace-nowrap xl:text-[30px]">
                    {m.nazwa}
                  </h3>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
