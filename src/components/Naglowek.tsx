"use client";

import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronDown, Phone } from "lucide-react";
import { firma, grupyUslug, miasta } from "@/lib/dane";
import { Logo } from "./Logo";
import { MapaRozciagnieta } from "./MapaRozciagnieta";

type Panel = "uslugi" | "miasta" | null;

const linkiProste = [
  ["O nas", "/o-nas"],
  ["Blog", "/blog"],
  ["Kontakt", "/#kontakt"],
] as const;

// Grupa z najdłuższą listą usług wyznacza wysokość panelu mega menu.
const najdluzsza = grupyUslug.reduce(
  (m, g, i) => (g.uslugi.length > grupyUslug[m].uslugi.length ? i : m),
  0,
);

export function Naglowek() {
  const [panel, setPanel] = useState<Panel>(null);
  const [menuMobilne, setMenuMobilne] = useState(false);
  const [przewiniety, setPrzewiniety] = useState(false);
  const [przyStopce, setPrzyStopce] = useState(false);
  const [grupa, setGrupa] = useState(0);
  const [miasto, setMiasto] = useState<string | null>(null);
  const naglowek = useRef<HTMLElement>(null);
  const zamkniecie = useRef<ReturnType<typeof setTimeout> | null>(null);
  const otwartoNajechaniem = useRef(false);

  // Nagłówek jest widoczny na całej stronie; po przewinięciu dostaje tło i cień.
  // Chowa się tylko przy stopce, bo ona ma to samo logo i telefon.
  useEffect(() => {
    let klatka = 0;
    const licz = () => {
      klatka = 0;
      setPrzewiniety(window.scrollY > 8);
      const stopka = document.querySelector("footer");
      setPrzyStopce(!!stopka && stopka.getBoundingClientRect().top < 120);
    };
    const naPrzewijanie = () => {
      if (!klatka) klatka = requestAnimationFrame(licz);
    };
    licz();
    window.addEventListener("scroll", naPrzewijanie, { passive: true });
    return () => {
      window.removeEventListener("scroll", naPrzewijanie);
      cancelAnimationFrame(klatka);
    };
  }, []);

  useEffect(() => {
    const klawisz = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanel(null);
        setMenuMobilne(false);
      }
    };
    const klik = (e: PointerEvent) => {
      if (naglowek.current && !naglowek.current.contains(e.target as Node))
        setPanel(null);
    };
    document.addEventListener("keydown", klawisz);
    document.addEventListener("pointerdown", klik);
    return () => {
      document.removeEventListener("keydown", klawisz);
      document.removeEventListener("pointerdown", klik);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menuMobilne ? "hidden" : "";
  }, [menuMobilne]);

  const otworz = (p: Panel) => {
    if (zamkniecie.current) clearTimeout(zamkniecie.current);
    if (p !== panel) otwartoNajechaniem.current = true;
    setPanel(p);
  };
  const zamknijPozniej = () => {
    if (zamkniecie.current) clearTimeout(zamkniecie.current);
    zamkniecie.current = setTimeout(() => {
      setPanel(null);
      otwartoNajechaniem.current = false;
    }, 220);
  };
  // Panel otwarty najechaniem kliknięcie zostawia otwarty (zamyka go zjechanie kursorem albo Escape).
  // Otwarty klawiaturą lub kliknięciem: kliknięcie przełącza.
  const przelacz = (p: Exclude<Panel, null>) => {
    if (panel === p && !otwartoNajechaniem.current) {
      setPanel(null);
      return;
    }
    if (panel !== p) otwartoNajechaniem.current = false;
    setPanel(p);
  };

  const schowany = przyStopce && !panel && !menuMobilne;

  return (
    <>
      <a
        href="#tresc"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-czern focus:px-4 focus:py-3 focus:text-tlo"
      >
        Przejdź do treści
      </a>
      <header
        ref={naglowek}
        onMouseLeave={zamknijPozniej}
        className={`sticky top-0 z-50 h-[84px] ${schowany ? "pointer-events-none" : ""}`}
      >
        {/* Czarna, pływająca wyspa: ten sam kształt co czarne sekcje (16 px).
            Mega menu rozwija się wewnątrz niej. */}
        <div
          data-naglowek
          data-schowany={schowany || undefined}
          className={`wyspa-szklo absolute inset-x-3 top-3 mx-auto max-w-[1240px] overflow-hidden rounded-2xl text-white sm:inset-x-4 ${
            przewiniety || panel
              ? "shadow-[0_14px_36px_rgb(13_16_14/0.22)]"
              : ""
          }`}
        >
          <div className="wrap flex h-[72px] items-center justify-between gap-6">
            <Link
              href="/"
              aria-label="Pogotowie Sanitarne, strona główna"
              className="relative z-10 flex shrink-0"
              onClick={() => setMenuMobilne(false)}
            >
              <Logo jasne />
            </Link>

            <nav aria-label="Główna" className="hidden lg:block">
              <ul className="flex items-center gap-1 text-[15px] font-medium">
                {(["uslugi", "miasta"] as const).map((p) => (
                  <li key={p}>
                    <button
                      type="button"
                      aria-expanded={panel === p}
                      aria-controls={`panel-${p}`}
                      onClick={() => przelacz(p)}
                      onMouseEnter={() => otworz(p)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors duration-300 ${
                        panel === p
                          ? "bg-white/12 text-white"
                          : "text-white/85 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {p === "uslugi" ? "Usługi" : "Miasta"}
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-4 transition-transform duration-400 ease-[var(--ease-miekki)] ${panel === p ? "rotate-180" : ""}`}
                      />
                    </button>
                  </li>
                ))}
                {linkiProste.map(([nazwa, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      onMouseEnter={zamknijPozniej}
                      className="inline-flex rounded-full px-4 py-2 text-white/85 transition-colors duration-300 hover:bg-white/10 hover:text-white"
                    >
                      {nazwa}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden items-center gap-5 lg:flex">
              <a
                href={firma.telefonHref}
                className="odslon odslon-alarm odslon-maly odslon-lewo"
              >
                <span className="odslon-ikona-start" aria-hidden="true">
                  <Phone />
                </span>
                <span className="odslon-tekst liczby">{firma.telefon}</span>
                <span className="odslon-ikona" aria-hidden="true">
                  <Phone />
                </span>
              </a>
            </div>

            <div className="relative z-10 flex items-center gap-2 lg:hidden">
              <a
                href={firma.telefonHref}
                aria-label={`Zadzwoń: ${firma.telefon}`}
                className="przycisk przycisk-alarm size-12 min-h-0 p-0"
              >
                <Phone aria-hidden="true" className="size-5" />
              </a>
              <button
                type="button"
                aria-expanded={menuMobilne}
                aria-controls="menu-mobilne"
                aria-label={menuMobilne ? "Zamknij menu" : "Otwórz menu"}
                onClick={() => setMenuMobilne(!menuMobilne)}
                className="relative grid size-12 place-items-center rounded-lg border border-white/25 transition-[background-color,transform] duration-200 active:scale-95"
              >
                <span aria-hidden="true" className="relative block h-3.5 w-5">
                  <span
                    className={`absolute left-0 block h-0.5 w-5 rounded-full bg-white transition-all duration-500 ease-[var(--ease-miekki)] ${
                      menuMobilne ? "top-1.5 rotate-45" : "top-0"
                    }`}
                  />
                  <span
                    className={`absolute top-1.5 left-0 block h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                      menuMobilne ? "scale-x-0 opacity-0" : ""
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-0.5 w-5 rounded-full bg-white transition-all duration-500 ease-[var(--ease-miekki)] ${
                      menuMobilne ? "top-1.5 -rotate-45" : "top-3"
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Mega menu: pasek rozwija się w dół w panel
            w tym samym kolorze. Po lewej duże nazwy, wskazana świeci, reszta przygasa; obok usługi
            z grupy i jej zdjęcie (przy miastach: mapa z podświetlonym miastem). */}
          <div
            className={`hidden lg:grid ${
              panel
                ? "grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[var(--ease-miekki)]"
                : "grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out"
            }`}
          >
            <div className="overflow-hidden">
              {/* Oba panele leżą w tej samej komórce siatki, więc mają jedną wysokość (wyższego
                  z nich); niewidoczny jest wyłączony z klawiatury i czytników ekranu. */}
              <div className="grid">
                <div
                  id="panel-uslugi"
                  onMouseEnter={() => otworz("uslugi")}
                  inert={panel !== "uslugi"}
                  aria-hidden={panel !== "uslugi"}
                  data-aktywny={panel === "uslugi" || undefined}
                  className={`wrap grid grid-cols-[1.15fr_1fr_0.85fr] gap-12 border-t border-white/10 pt-10 pb-12 [grid-area:1/1] ${panel === "uslugi" ? "" : "invisible"}`}
                >
                  <div>
                    <p
                      className="menu-wejscie text-sm text-mieta-tekst/70"
                      style={{ "--d": "60ms" } as React.CSSProperties}
                    >
                      Usługi
                    </p>
                    <ul className="mt-4 space-y-1">
                      {grupyUslug.map((g, i) => (
                        <li
                          key={g.nazwa}
                          className="menu-wejscie"
                          style={
                            {
                              "--d": `${100 + i * 55}ms`,
                            } as React.CSSProperties
                          }
                        >
                          <button
                            type="button"
                            onMouseEnter={() => setGrupa(i)}
                            onFocus={() => setGrupa(i)}
                            onClick={() => setGrupa(i)}
                            aria-pressed={grupa === i}
                            className={`relative block text-left font-display text-[30px] leading-[1.15] font-extrabold tracking-tight transition-colors duration-300 xl:text-[34px] ${
                              grupa === i
                                ? "text-white"
                                : "text-white/35 hover:text-white/70"
                            }`}
                          >
                            {/* Znacznik wskazanej grupy: zielona kreska wysuwa się, nazwa odsuwa się w prawo
                              (transform, więc nic się nie przełamuje). */}
                            <span
                              aria-hidden="true"
                              className={`absolute top-[0.6em] left-0 h-[3px] w-6 origin-left rounded-full bg-zielony-na-czarnym transition-transform duration-500 ease-[var(--ease-miekki)] ${
                                grupa === i ? "scale-x-100" : "scale-x-0"
                              }`}
                            />
                            <span
                              className={`block transition-transform duration-500 ease-[var(--ease-miekki)] ${
                                grupa === i ? "translate-x-9" : ""
                              }`}
                            >
                              {g.nazwa}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Stała wysokość panelu: niewidoczna najdłuższa lista trzyma miejsce, więc panel
                    nie skacze przy zmianie grupy. */}
                  <div className="grid">
                    <div
                      aria-hidden="true"
                      className="invisible [grid-area:1/1]"
                    >
                      <p
                        className="text-sm text-mieta-tekst/70"
                        style={{ "--d": "80ms" } as React.CSSProperties}
                      >
                        {grupyUslug[najdluzsza].krotko}
                      </p>
                      <ul className="mt-4 space-y-1">
                        {grupyUslug[najdluzsza].uslugi.map((u, i) => (
                          <li
                            key={u.slug}

                            style={
                              {
                                "--d": `${120 + i * 45}ms`,
                              } as React.CSSProperties
                            }
                          >
                            <a
                              href={`/${u.slug}`}
                              className="group -mx-3 block rounded-lg px-3 py-2.5 transition-colors duration-300 hover:bg-white/[0.07]"
                            >
                              <span className="flex items-center gap-1.5 text-[17px] font-semibold">
                                {u.nazwa}
                                <ArrowRight
                                  aria-hidden="true"
                                  className="size-4 -translate-x-1 text-zielony-na-czarnym opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                                />
                              </span>
                              <span className="block text-sm text-mieta-tekst/80">
                                {u.opis}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div key={grupa} className="[grid-area:1/1]">
                      <p
                        className="menu-wejscie text-sm text-mieta-tekst/70"
                        style={{ "--d": "80ms" } as React.CSSProperties}
                      >
                        {grupyUslug[grupa].krotko}
                      </p>
                      <ul className="mt-4 space-y-1">
                        {grupyUslug[grupa].uslugi.map((u, i) => (
                          <li
                            key={u.slug}
                            className="menu-wejscie"
                            style={
                              {
                                "--d": `${120 + i * 45}ms`,
                              } as React.CSSProperties
                            }
                          >
                            <a
                              href={`/${u.slug}`}
                              className="group -mx-3 block rounded-lg px-3 py-2.5 transition-colors duration-300 hover:bg-white/[0.07]"
                            >
                              <span className="flex items-center gap-1.5 text-[17px] font-semibold">
                                {u.nazwa}
                                <ArrowRight
                                  aria-hidden="true"
                                  className="size-4 -translate-x-1 text-zielony-na-czarnym opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                                />
                              </span>
                              <span className="block text-sm text-mieta-tekst/80">
                                {u.opis}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div
                    className="menu-wejscie relative aspect-[4/5] max-h-[380px] self-start overflow-hidden rounded-xl"
                    style={{ "--d": "160ms" } as React.CSSProperties}
                  >
                    {grupyUslug.map((g, i) => (
                      <Image
                        key={g.nazwa}
                        src={g.zdjecie}
                        alt={i === grupa ? g.alt : ""}
                        fill
                        sizes="320px"
                        className={`object-cover transition-[opacity,scale] duration-700 ease-[var(--ease-miekki)] ${
                          i === grupa
                            ? "scale-100 opacity-100"
                            : "scale-105 opacity-0"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div
                  id="panel-miasta"
                  onMouseEnter={() => otworz("miasta")}
                  inert={panel !== "miasta"}
                  aria-hidden={panel !== "miasta"}
                  data-aktywny={panel === "miasta" || undefined}
                  className={`wrap grid grid-cols-[1.15fr_1fr] gap-12 border-t border-white/10 pt-10 pb-12 [grid-area:1/1] ${panel === "miasta" ? "" : "invisible"}`}
                >
                  <div>
                    <p
                      className="menu-wejscie text-sm text-mieta-tekst/70"
                      style={{ "--d": "60ms" } as React.CSSProperties}
                    >
                      Miasta
                    </p>
                    <ul
                      className="mt-4 space-y-1"
                      onMouseLeave={() => setMiasto(null)}
                    >
                      {miasta.map((m, i) => (
                        <li
                          key={m.slug}
                          className="menu-wejscie"
                          style={
                            {
                              "--d": `${100 + i * 55}ms`,
                            } as React.CSSProperties
                          }
                        >
                          <a
                            href={`/${m.slug}`}
                            onMouseEnter={() => setMiasto(m.nazwa)}
                            onFocus={() => setMiasto(m.nazwa)}
                            onBlur={() => setMiasto(null)}
                            className={`group inline-flex items-center gap-3 font-display text-[30px] leading-[1.15] font-extrabold tracking-tight transition-colors duration-300 xl:text-[34px] ${
                              miasto === null || miasto === m.nazwa
                                ? "text-white"
                                : "text-white/35"
                            }`}
                          >
                            {m.nazwa}
                            <ArrowUpRight
                              aria-hidden="true"
                              className="strzalka strzalka-ukos size-6 text-zielony-na-czarnym"
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div
                    className="menu-wejscie relative isolate h-[380px] w-full overflow-hidden rounded-xl bg-zielony-ciemny"
                    style={{ "--d": "160ms" } as React.CSSProperties}
                  >
                    <MapaRozciagnieta aktywne={miasto} wMenu />
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10">
                <div className="wrap flex items-center justify-between gap-4 py-4 text-[15px] text-mieta-tekst">
                  <p>
                    Nie wiesz, której usługi potrzebujesz? Opisz sytuację,
                    doradzimy.
                  </p>
                  <a
                    href={firma.telefonHref}
                    className="group inline-flex items-center gap-2 font-semibold text-white"
                  >
                    <Phone aria-hidden="true" className="size-4" />
                    <span className="podkreslenie liczby">
                      Zadzwoń: {firma.telefon}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Przyciemnienie strony pod otwartym mega menu. */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-40 hidden bg-czern/40 lg:block ${
          panel
            ? "visible opacity-100 transition-opacity duration-500"
            : "invisible opacity-0 transition-[opacity,visibility] duration-300"
        }`}
      />

      {/* Menu na telefonie */}
      <div
        id="menu-mobilne"
        inert={!menuMobilne}
        className={`fixed inset-0 z-40 overflow-y-auto bg-tlo pt-28 pb-10 lg:hidden ${
          menuMobilne
            ? "visible opacity-100 transition-[opacity,visibility] duration-300"
            : "invisible opacity-0 transition-[opacity,visibility] duration-200"
        }`}
      >
        <nav aria-label="Menu" className="wrap">
          {[
            <div key="u">
              <p className="mb-2 text-sm font-medium text-tekst-2">Usługi</p>
              <ul className="divide-y divide-linia overflow-hidden rounded-xl border border-linia bg-karta">
                {grupyUslug.map((g) => (
                  <li key={g.nazwa}>
                    <details className="group">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-4 font-semibold transition-colors group-open:bg-mieta-tlo group-open:text-zielony-ciemny">
                        {g.nazwa}
                        <ChevronDown
                          aria-hidden="true"
                          className="size-4 transition-transform duration-300 group-open:rotate-180"
                        />
                      </summary>
                      <ul className="px-4 pt-1 pb-3">
                        {g.uslugi.map((u) => (
                          <li key={u.slug}>
                            <a
                              href={`/${u.slug}`}
                              onClick={() => setMenuMobilne(false)}
                              className="flex min-h-11 items-center text-tekst-2"
                            >
                              {u.nazwa}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ))}
              </ul>
            </div>,
            <div key="m">
              <p className="mt-6 mb-2 text-sm font-medium text-tekst-2">
                Miasta
              </p>
              <ul className="grid grid-cols-2 gap-2">
                {miasta.map((m) => (
                  <li
                    key={m.slug}
                    className={m.slug === "cala-polska" ? "col-span-2" : ""}
                  >
                    <a
                      href={`/${m.slug}`}
                      onClick={() => setMenuMobilne(false)}
                      className="flex min-h-12 items-center rounded-lg bg-mieta-tlo px-4 font-semibold text-zielony-ciemny active:bg-mieta"
                    >
                      {m.nazwa}
                    </a>
                  </li>
                ))}
              </ul>
            </div>,
            <ul key="l" className="mt-6 space-y-1 text-lg font-semibold">
              {linkiProste.map(([nazwa, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setMenuMobilne(false)}
                    className="flex min-h-11 items-center"
                  >
                    {nazwa}
                  </a>
                </li>
              ))}
            </ul>,
            <div key="t">
              <PrzyciskOdslon href={firma.telefonHref} className="mt-8 w-full">
                Zadzwoń: <span className="liczby">{firma.telefon}</span>
              </PrzyciskOdslon>
              <p className="mt-3 text-center text-sm text-tekst-2">
                {firma.godziny}
              </p>
            </div>,
          ].map((blok, i) => (
            <div
              key={i}
              className={`transition-[opacity,transform] duration-500 ease-[var(--ease-miekki)] ${
                menuMobilne
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              }`}
              style={{
                transitionDelay: menuMobilne ? `${80 + i * 50}ms` : "0ms",
              }}
            >
              {blok}
            </div>
          ))}
        </nav>
      </div>
    </>
  );
}
