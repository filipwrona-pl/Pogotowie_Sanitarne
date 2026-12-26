"use client";

import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent as KlawiszWPanelu, type ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronDown, Phone } from "lucide-react";
import { firma, grupyUslug, miasta } from "@/lib/dane";
import { Logo } from "./Logo";
import { MapaRozciagnieta } from "./MapaRozciagnieta";

type Panel = "uslugi" | "miasta" | null;

const linkiProste = [
  ["O nas", "/o-nas"],
  ["Blog", "/blog"],
  ["Kontakt", "/kontakt"],
] as const;

// Bieżąca pozycja menu: sama strona albo podstrona w środku działu, np. artykuł na blogu.
const biezaca = (sciezka: string, href: string) =>
  sciezka === href ? "page" : sciezka.startsWith(`${href}/`) ? "true" : undefined;

// Grupa z najdłuższą listą usług wyznacza wysokość panelu mega menu.
const najdluzsza = grupyUslug.reduce(
  (m, g, i) => (g.uslugi.length > grupyUslug[m].uslugi.length ? i : m),
  0,
);

// Tab z nazwy grupy przechodzi do jej usług, a z ostatniej usługi do następnej grupy.
function tabPrzezGrupy(e: KlawiszWPanelu<HTMLElement>, grupa: number) {
  if (e.key !== "Tab") return;
  const nazwy = [...e.currentTarget.querySelectorAll<HTMLElement>("[data-grupa]")];
  const linki = [...e.currentTarget.querySelectorAll<HTMLElement>("[data-uslugi-grupy] a")];
  const teraz = document.activeElement as HTMLElement;
  let cel: HTMLElement | undefined;
  if (nazwy.includes(teraz)) cel = e.shiftKey ? undefined : linki[0];
  else if (e.shiftKey) cel = teraz === linki[0] ? nazwy[grupa] : undefined;
  else if (teraz === linki[linki.length - 1]) cel = nazwy[grupa + 1];
  if (!cel) return;
  e.preventDefault();
  cel.focus();
}

// Duża nazwa grupy w mega menu. Wskazanie pokazuje jej usługi, a kliknięcie otwiera stronę grupy, jeśli grupa ją ma.
function NazwaGrupy({
  nazwa,
  href,
  biezaca,
  wskazana,
  wskaz,
}: {
  nazwa: string;
  href?: string;
  biezaca?: "page" | "true";
  wskazana: boolean;
  wskaz: () => void;
}) {
  const klasa = `relative block text-left font-display text-[28px] leading-[1.15] font-extrabold tracking-tight transition-colors duration-300 xl:text-[36px] ${
    wskazana ? "text-white" : "text-white/35 hover:text-white/70"
  }`;
  const srodek = (
    <>
      {/* Zielona kreska wysuwa się, nazwa odsuwa się w prawo (transform, więc nic się nie przełamuje). */}
      <span
        aria-hidden="true"
        className={`absolute top-[0.6em] left-0 h-[3px] w-6 origin-left rounded-full bg-zielony-na-czarnym transition-transform duration-500 ease-[var(--ease-miekki)] ${
          wskazana ? "scale-x-100" : "scale-x-0"
        }`}
      />
      <span
        className={`block transition-transform duration-500 ease-[var(--ease-miekki)] ${wskazana ? "translate-x-9" : ""}`}
      >
        {nazwa}
      </span>
    </>
  );
  if (href)
    return (
      <a href={href} aria-current={biezaca} data-grupa="" onMouseEnter={wskaz} onFocus={wskaz} className={klasa}>
        {srodek}
      </a>
    );
  return (
    <button
      type="button"
      data-grupa=""
      aria-pressed={wskazana}
      onMouseEnter={wskaz}
      onFocus={wskaz}
      onClick={wskaz}
      className={klasa}
    >
      {srodek}
    </button>
  );
}

// Pozycja menu na telefonie, która rozwija listę linków.
function PozycjaRozwijana({
  nazwa,
  id,
  kolejnosc,
  otwarta,
  przelacz,
  children,
}: {
  nazwa: string;
  id: string;
  kolejnosc: number;
  otwarta: boolean;
  przelacz: () => void;
  children: ReactNode;
}) {
  return (
    <li
      className="menu-pozycja flex flex-auto shrink-0 flex-col"
      style={{ "--i": kolejnosc } as React.CSSProperties}
    >
      <button
        type="button"
        aria-expanded={otwarta}
        aria-controls={id}
        onClick={przelacz}
        className="menu-wiersz flex w-full flex-1 items-center justify-between text-left font-display text-[28px] sm:text-[36px] font-extrabold tracking-tight active:text-zielony-ciemny"
      >
        {nazwa}
        <ChevronDown
          aria-hidden="true"
          className={`size-5 transition-transform duration-300 ease-[var(--ease-miekki)] ${otwarta ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id={id}
        inert={!otwarta}
        className={`grid transition-[grid-template-rows] duration-300 ease-[var(--ease-miekki)] motion-reduce:transition-none ${
          otwarta ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pt-1">{children}</div>
        </div>
      </div>
    </li>
  );
}

export function Naglowek() {
  const sciezka = usePathname();
  const wMiescie = miasta.some((m) => sciezka === `/${m.slug}`);
  const wUsludze = grupyUslug.some(
    (g) => sciezka === `/${g.slug}` || g.uslugi.some((u) => sciezka === `/${u.slug}`),
  );
  const [panel, setPanel] = useState<Panel>(null);
  const [menuMobilne, setMenuMobilne] = useState(false);
  const [rozwinieta, setRozwinieta] = useState<Panel>(null);
  const przyciskMenu = useRef<HTMLButtonElement>(null);
  const [przewiniety, setPrzewiniety] = useState(false);
  const [przyStopce, setPrzyStopce] = useState(false);
  const [grupa, setGrupa] = useState(0);
  // Zdjęcia i mapa w mega menu pobierają się dopiero, gdy kursor albo klawiatura wejdzie do nagłówka.
  const [zdjeciaMenu, setZdjeciaMenu] = useState(false);
  const [miasto, setMiasto] = useState<string | null>(null);
  const naglowek = useRef<HTMLElement>(null);
  const zamkniecie = useRef<ReturnType<typeof setTimeout> | null>(null);
  const otwartoNajechaniem = useRef(false);

  // Nagłówek jest widoczny na całej stronie; po przewinięciu dostaje tło i cień.
  // Na komputerze chowa się przy stopce, bo ona ma to samo logo i telefon. Na telefonie i tablecie zostaje.
  useEffect(() => {
    const komputer = window.matchMedia("(min-width: 1024px)");
    let klatka = 0;
    const licz = () => {
      klatka = 0;
      setPrzewiniety(window.scrollY > 8);
      const stopka = document.querySelector("footer");
      setPrzyStopce(komputer.matches && !!stopka && stopka.getBoundingClientRect().top < window.innerHeight * 0.6);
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
        // Fokus z panelu wraca do przycisku, który go otworzył.
        const mega = document.getElementById("mega-menu");
        if (mega?.contains(document.activeElement))
          naglowek.current?.querySelector<HTMLElement>('nav button[aria-expanded="true"]')?.focus();
        setPanel(null);
        setMenuMobilne(false);
        const menu = document.getElementById("menu-mobilne");
        if (menu?.contains(document.activeElement)) przyciskMenu.current?.focus();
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
    if (!menuMobilne) return;
    // Strona pod otwartym menu stoi i jest wyłączona z klawiatury oraz czytników ekranu.
    const html = document.documentElement;
    const reszta = document.querySelectorAll<HTMLElement>("main, footer");
    const komputer = window.matchMedia("(min-width: 1024px)");
    const zamknij = () => setMenuMobilne(false);
    html.style.overflow = "hidden";
    reszta.forEach((e) => (e.inert = true));
    komputer.addEventListener("change", zamknij);
    return () => {
      html.style.overflow = "";
      reszta.forEach((e) => (e.inert = false));
      komputer.removeEventListener("change", zamknij);
    };
  }, [menuMobilne]);

  const zamknijMenu = () => setMenuMobilne(false);
  const przelaczPozycje = (p: Exclude<Panel, null>) =>
    setRozwinieta(rozwinieta === p ? null : p);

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
        onPointerEnter={(e) => e.pointerType === "mouse" && setZdjeciaMenu(true)}
        onFocus={() => setZdjeciaMenu(true)}
        onMouseLeave={zamknijPozniej}
        className={`sticky top-0 z-50 h-[84px] ${schowany ? "pointer-events-none" : ""}`}
      >
        {/* Czarna, pływająca wyspa: ten sam kształt co czarne sekcje (16 px).
            Mega menu rozwija się wewnątrz niej. */}
        <div
          data-naglowek
          data-schowany={schowany || undefined}
          className={`wyspa-szklo absolute inset-x-3 top-3 mx-auto max-w-[1240px] overflow-hidden rounded-2xl text-white sm:inset-x-4 ${
            przewiniety || panel || menuMobilne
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
              <ul className="flex items-center gap-1 text-[16px] font-medium">
                {(["uslugi", "miasta"] as const).map((p) => (
                  <li key={p}>
                    <button
                      type="button"
                      aria-expanded={panel === p}
                      aria-controls={`panel-${p}`}
                      onClick={() => przelacz(p)}
                      onMouseEnter={() => otworz(p)}
                      data-biezace={(p === "miasta" ? wMiescie : wUsludze) || undefined}
                      className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors duration-300 after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:rounded-full data-biezace:text-white data-biezace:after:bg-zielony-na-czarnym ${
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
                      aria-current={biezaca(sciezka, href)}
                      onMouseEnter={zamknijPozniej}
                      className="relative inline-flex rounded-full px-4 py-2 text-white/85 transition-colors duration-300 after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:rounded-full hover:bg-white/10 hover:text-white aria-[current]:text-white aria-[current]:after:bg-zielony-na-czarnym"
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
                className="naglowek-sluchawka przycisk przycisk-alarm size-12 min-h-0 p-0"
              >
                <Phone aria-hidden="true" className="size-5" />
              </a>
              <button
                ref={przyciskMenu}
                type="button"
                aria-expanded={menuMobilne}
                aria-controls="menu-mobilne"
                aria-label={menuMobilne ? "Zamknij menu" : "Otwórz menu"}
                onClick={() => {
                  if (!menuMobilne) setRozwinieta(null);
                  setMenuMobilne(!menuMobilne);
                }}
                className="relative grid size-12 place-items-center rounded-lg border border-white/25 transition-[background-color,transform] duration-200 active:scale-95"
              >
                <span aria-hidden="true" className="relative block h-3.5 w-5">
                  <span
                    className={`absolute left-0 block h-0.5 w-5 rounded-full bg-white transition-[top,rotate] duration-500 ease-[var(--ease-miekki)] ${
                      menuMobilne ? "top-1.5 rotate-45" : "top-0"
                    }`}
                  />
                  <span
                    className={`absolute top-1.5 left-0 block h-0.5 w-5 rounded-full bg-white transition-[scale,opacity] duration-300 ${
                      menuMobilne ? "scale-x-0 opacity-0" : ""
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-0.5 w-5 rounded-full bg-white transition-[top,rotate] duration-500 ease-[var(--ease-miekki)] ${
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
            id="mega-menu"
            inert={!panel}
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
                  onKeyDown={(e) => tabPrzezGrupy(e, grupa)}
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
                          <NazwaGrupy
                            nazwa={g.nazwa}
                            href={g.slug && `/${g.slug}`}
                            biezaca={biezaca(sciezka, `/${g.slug}`)}
                            wskazana={grupa === i}
                            wskaz={() => setGrupa(i)}
                          />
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
                              aria-current={biezaca(sciezka, `/${u.slug}`)}
                              className="group -mx-3 block rounded-lg px-3 py-2.5 transition-colors duration-300 hover:bg-white/[0.07]"
                            >
                              <span className="flex items-center gap-1.5 text-[16px] font-semibold">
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
                    <div key={grupa} data-uslugi-grupy="" className="[grid-area:1/1]">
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
                              aria-current={biezaca(sciezka, `/${u.slug}`)}
                              className="group -mx-3 block rounded-lg px-3 py-2.5 transition-colors duration-300 hover:bg-white/[0.07]"
                            >
                              <span className="flex items-center gap-1.5 text-[16px] font-semibold">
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
                    {(zdjeciaMenu ? grupyUslug : []).map((g, i) => (
                      <Image
                        key={g.nazwa}
                        src={g.zdjecie}
                        alt={i === grupa ? g.alt : ""}
                        fill
                        sizes={`${Math.max(320, Math.ceil((380 * g.zdjecie.width) / g.zdjecie.height))}px`}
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
                            aria-current={biezaca(sciezka, `/${m.slug}`)}
                            onMouseEnter={() => setMiasto(m.nazwa)}
                            onFocus={() => setMiasto(m.nazwa)}
                            onBlur={() => setMiasto(null)}
                            className={`group inline-flex items-center gap-3 font-display text-[28px] leading-[1.15] font-extrabold tracking-tight transition-colors duration-300 xl:text-[36px] ${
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
                    {zdjeciaMenu ? <MapaRozciagnieta aktywne={miasto} wMenu /> : null}
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10">
                <div className="wrap flex items-center justify-between gap-4 py-4 text-[16px] text-mieta-tekst">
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

          {/* Menu na telefonie i tablecie: wyspa rozwija się w dół, w środku biała karta z linkami
              i czerwony telefon. Zajmuje cały ekran, pozycje dzielą się wysokością karty.
              Przewija się tylko karta z rozwiniętymi usługami. */}
          <div
            id="menu-mobilne"
            inert={!menuMobilne}
            data-otwarte={menuMobilne || undefined}
            className="menu-mobilne lg:hidden"
          >
            <div className="overflow-hidden">
              <div className="p-2 pt-0">
                <nav
                  aria-label="Menu"
                  data-przewijana={rozwinieta === "uslugi" || undefined}
                  className="menu-karta flex flex-col rounded-xl px-4 py-1 text-czern"
                >
                  <ul className="flex flex-1 flex-col divide-y divide-linia">
                    <PozycjaRozwijana
                      nazwa="Usługi"
                      id="menu-uslugi"
                      kolejnosc={0}
                      otwarta={rozwinieta === "uslugi"}
                      przelacz={() => przelaczPozycje("uslugi")}
                    >
                      {grupyUslug.map((g) => (
                        <div key={g.nazwa} className="pt-4 pb-3 not-first:border-t not-first:border-linia-2 first:pt-1">
                          <p className="font-display text-[20px] leading-tight font-extrabold tracking-tight text-balance text-zielony-ciemny">
                            {g.slug ? (
                              <a
                                href={`/${g.slug}`}
                                aria-current={biezaca(sciezka, `/${g.slug}`)}
                                onClick={zamknijMenu}
                                className="group flex min-h-11 items-center justify-between gap-3 aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-4"
                              >
                                {g.nazwa}
                                <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-zielony" />
                              </a>
                            ) : (
                              g.nazwa
                            )}
                          </p>
                          <ul className="mt-1">
                            {g.uslugi.map((u) => (
                              <li key={u.slug}>
                                <a
                                  href={`/${u.slug}`}
                                  aria-current={biezaca(sciezka, `/${u.slug}`)}
                                  onClick={zamknijMenu}
                                  className="-mx-2 flex min-h-11 items-center rounded-lg px-2 text-[16px] text-tekst-2 active:bg-mieta-tlo aria-[current]:font-semibold aria-[current]:text-zielony-ciemny"
                                >
                                  {u.nazwa}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </PozycjaRozwijana>
                    <PozycjaRozwijana
                      nazwa="Miasta"
                      id="menu-miasta"
                      kolejnosc={1}
                      otwarta={rozwinieta === "miasta"}
                      przelacz={() => przelaczPozycje("miasta")}
                    >
                      <ul className="grid grid-cols-2 gap-1.5 pb-2">
                        {miasta.map((m) => (
                          <li
                            key={m.slug}
                            className={m.slug === "cala-polska" ? "col-span-2" : ""}
                          >
                            <a
                              href={`/${m.slug}`}
                              aria-current={biezaca(sciezka, `/${m.slug}`)}
                              onClick={zamknijMenu}
                              className="flex min-h-11 items-center rounded-xl bg-zielony-ciemny px-4 font-display text-[18px] font-extrabold tracking-tight text-white transition-colors duration-200 active:bg-[#175d34] [@media(min-height:740px)]:min-h-16 [@media(min-height:740px)]:text-[20px]"
                            >
                              {m.nazwa}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </PozycjaRozwijana>
                    {linkiProste.map(([nazwa, href], i) => (
                      <li
                        key={href}
                        className="menu-pozycja flex flex-auto shrink-0 flex-col"
                        style={{ "--i": i + 2 } as React.CSSProperties}
                      >
                        <a
                          href={href}
                          aria-current={biezaca(sciezka, href)}
                          onClick={zamknijMenu}
                          className="menu-wiersz flex flex-1 items-center font-display text-[28px] sm:text-[36px] font-extrabold tracking-tight decoration-zielony decoration-3 underline-offset-6 active:text-zielony-ciemny aria-[current]:text-zielony-ciemny aria-[current]:underline"
                        >
                          {nazwa}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div
                  className="menu-pozycja mt-2"
                  style={{ "--i": 5 } as React.CSSProperties}
                >
                  <PrzyciskOdslon href={firma.telefonHref} className="w-full">
                    Zadzwoń: <span className="liczby">{firma.telefon}</span>
                  </PrzyciskOdslon>
                  <p className="menu-godziny pt-2.5 pb-1.5 text-center text-sm text-mieta-tekst">
                    {firma.godziny}
                  </p>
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

      {/* Przyciemnienie strony pod otwartym menu na telefonie; dotknięcie zamyka menu. */}
      <div
        aria-hidden="true"
        onClick={() => setMenuMobilne(false)}
        className={`fixed inset-0 z-[45] bg-czern/50 lg:hidden ${
          menuMobilne
            ? "visible opacity-100 transition-opacity duration-400"
            : "invisible opacity-0 transition-[opacity,visibility] duration-200"
        }`}
      />
    </>
  );
}
