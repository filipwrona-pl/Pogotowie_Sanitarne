"use client";

import { useEffect, useRef, type FocusEvent, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { ustawWybor } from "@/lib/wybor";

const NA_START = "panel: menu: pozycja: grupa:0 mapa:";
const MYSZKA = "[data-najechanie]";

// Zachowanie nagłówka: mega menu, menu na telefonie, cień po przewinięciu i chowanie się przy stopce.
// Układ rysuje Naglowek.tsx, tu zmieniają się tylko atrybuty (lib/wybor.ts). Stan:
//   panel: uslugi albo miasta w mega menu, menu: tak, gdy otwarte jest menu na telefonie,
//   pozycja: rozwinięta lista w menu na telefonie, grupa: wskazana grupa usług, mapa: wskazane miasto.
export function RuchNaglowka({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const zamkniecie = useRef(0);
  const otwartoNajechaniem = useRef(false);

  const jest = (x: string) => ref.current!.dataset.stan!.split(" ").includes(x);
  const schowajPrzyStopce = () => {
    // Przewinięcie może jeszcze przyjść, gdy przy zmianie strony nagłówka już nie ma.
    const wyspa = ref.current?.querySelector("[data-naglowek]");
    wyspa?.toggleAttribute("data-schowany", wyspa.hasAttribute("data-przy-stopce") && jest("panel:") && jest("menu:"));
  };
  const ustaw = (stan: string) => {
    if (!ref.current) return;
    ustawWybor(ref.current, stan);
    schowajPrzyStopce();
  };

  // Strona pod otwartym menu na telefonie stoi i jest wyłączona z klawiatury oraz czytników ekranu.
  const ustawMenu = (tak: boolean) => {
    if (tak === jest("menu:tak")) return;
    ustaw(tak ? "menu:tak pozycja:" : "menu:");
    ref.current!.querySelector("[aria-controls=menu-mobilne]")!.ariaLabel = tak ? "Zamknij menu" : "Otwórz menu";
    document.documentElement.style.overflow = tak ? "hidden" : "";
    document.querySelectorAll<HTMLElement>("main, footer").forEach((e) => (e.inert = tak));
  };

  const otworzPanel = (panel: string, najechaniem: boolean) => {
    window.clearTimeout(zamkniecie.current);
    if (jest(`panel:${panel}`)) return;
    otwartoNajechaniem.current = najechaniem;
    ustaw(`panel:${panel}`);
  };
  const zamknijPozniej = () => {
    window.clearTimeout(zamkniecie.current);
    zamkniecie.current = window.setTimeout(() => ustaw("panel:"), 220);
  };

  useEffect(() => {
    const el = ref.current!;
    const wyspa = el.querySelector("[data-naglowek]")!;
    const komputer = window.matchMedia("(min-width: 1024px)");
    const nasluch = new AbortController();
    const na = { signal: nasluch.signal };
    let klatka = 0;
    // Na komputerze nagłówek chowa się przy stopce, bo ona ma to samo logo i telefon. Na telefonie i tablecie zostaje.
    const licz = () => {
      klatka = 0;
      const stopka = document.querySelector("footer")?.getBoundingClientRect().top ?? Infinity;
      wyspa.toggleAttribute("data-przewiniety", window.scrollY > 8);
      wyspa.toggleAttribute("data-przy-stopce", komputer.matches && stopka < window.innerHeight * 0.6);
      schowajPrzyStopce();
    };
    licz();
    window.addEventListener("scroll", () => (klatka ||= requestAnimationFrame(licz)), { ...na, passive: true });
    komputer.addEventListener("change", () => ustawMenu(false), na);
    document.addEventListener("pointerdown", (e) => !(e.target as Element).closest("header") && ustaw("panel:"), na);
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      // Fokus z panelu albo menu wraca do przycisku, który je otworzył.
      const fokus = document.activeElement;
      if (fokus?.closest("#mega-menu")) el.querySelector<HTMLElement>('nav button[aria-expanded="true"]')?.focus();
      if (fokus?.closest("#menu-mobilne")) el.querySelector<HTMLElement>("[aria-controls=menu-mobilne]")?.focus();
      ustaw("panel:");
      ustawMenu(false);
    }, na);
    return () => {
      nasluch.abort();
      cancelAnimationFrame(klatka);
      window.clearTimeout(zamkniecie.current);
      document.documentElement.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function klik(e: MouseEvent) {
    const cel = e.target as Element;
    const opcja = cel.closest<HTMLElement>("[data-wybor]")?.dataset.wybor;
    if (opcja?.startsWith("panel:")) {
      // Panel otwarty najechaniem kliknięcie zostawia otwarty, a otwarty klawiaturą lub kliknięciem przełącza.
      if (!jest(opcja)) otworzPanel(opcja.slice(6), false);
      else if (!otwartoNajechaniem.current) ustaw("panel:");
    } else if (opcja === "menu:tak") ustawMenu(!jest("menu:tak"));
    else if (opcja) ustaw(opcja.startsWith("pozycja:") && jest(opcja) ? "pozycja:" : opcja);
    if (cel.closest("[data-zamyka-menu], #menu-mobilne a, a[href='/']")) ustawMenu(false);
  }

  function najechanie(e: MouseEvent) {
    const cel = e.target as Element;
    const panel = cel.closest<HTMLElement>("[data-panel]")?.dataset.panel;
    if (panel) otworzPanel(panel, true);
    else if (cel.closest("nav a")) zamknijPozniej();
    wskaz(cel);
  }

  const wskaz = (cel: Element) => {
    const stan = cel.closest<HTMLElement>(MYSZKA)?.dataset.najechanie;
    if (stan && !jest(stan)) ustaw(stan);
  };

  function zjechanie(e: MouseEvent | FocusEvent) {
    const dokad = e.relatedTarget as Node | null;
    const lista = (e.target as Element).closest("[data-miasta]");
    if (lista && !lista.contains(dokad)) ustaw("mapa:");
    if (e.type === "mouseout" && !ref.current!.querySelector("header")!.contains(dokad)) zamknijPozniej();
  }

  // Tab z nazwy grupy przechodzi do jej usług, a z ostatniej usługi do następnej grupy.
  function tabPrzezGrupy(e: KeyboardEvent) {
    const panel = (e.target as Element).closest("#panel-uslugi");
    if (e.key !== "Tab" || !panel) return;
    const nazwy = [...panel.querySelectorAll<HTMLElement>("[data-grupa]")];
    const linki = [...panel.querySelectorAll<HTMLElement>("[data-uslugi-grupy][data-jest] a")];
    const teraz = e.target as HTMLElement;
    const grupa = nazwy.findIndex((n) => jest(n.dataset.najechanie!));
    let cel: HTMLElement | undefined;
    if (nazwy.includes(teraz)) cel = e.shiftKey ? undefined : linki[0];
    else if (e.shiftKey) cel = teraz === linki[0] ? nazwy[grupa] : undefined;
    else if (teraz === linki.at(-1)) cel = nazwy[grupa + 1];
    if (!cel) return;
    e.preventDefault();
    cel.focus();
  }

  return (
    <div
      ref={ref}
      data-stan={NA_START}
      className="contents"
      onClick={klik}
      onMouseOver={najechanie}
      onMouseOut={zjechanie}
      onFocus={(e) => wskaz(e.target)}
      onBlur={zjechanie}
      onKeyDown={tabPrzezGrupy}
    >
      {children}
    </div>
  );
}
