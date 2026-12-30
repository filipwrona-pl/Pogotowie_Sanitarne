"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

const SZYBKOSC = 38; // px na sekundę

// Karty jadą płynnie i bez końca: lista jest powtórzona trzy razy, a pasek stoi zawsze w środkowej kopii.
// Kopie dochodzą dopiero w przeglądarce, w HTML każda karta jest raz.
// Pasek staje, gdy kursor jest na kartach albo fokus w sekcji [data-karuzela], gdy jest poza ekranem i przy ograniczonym ruchu.
// Myszką można go złapać i przesuwać. Po przesunięciu palcem albo pauzie stoi, a przycisk [data-pauza] go wznawia.
export function Karuzela({ className, ...reszta }: HTMLAttributes<HTMLUListElement>) {
  const pasek = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = pasek.current!;
    const sekcja = el.closest<HTMLElement>("[data-karuzela]")!;
    const ruch = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const ile = el.children.length;
    const kopia = () =>
      [...el.children].slice(0, ile).map((k) => {
        const nowa = k.cloneNode(true) as HTMLElement;
        nowa.setAttribute("aria-hidden", "true");
        return nowa;
      });
    const kopie = [kopia(), kopia()];
    el.prepend(...kopie[0]);
    el.append(...kopie[1]);

    let widoczny = false;
    let wstrzymany = false;
    let dotkniety = false;
    let zatrzymany = false;
    let odKiedy = 0;
    let chwyt: { x: number; od: number } | null = null;
    let poz = 0;
    let klatka = 0;
    let poprzednia = 0;

    const zawin = (x: number) => {
      const p = (el.children[ile] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
      return p ? ((((x - p) % p) + p) % p) + p : x;
    };
    const ustaw = (x = el.scrollLeft) => {
      el.scrollLeft = poz = zawin(x);
    };
    const krok = (t: number) => {
      ustaw(poz + (Math.min(64, t - poprzednia) / 1000) * SZYBKOSC);
      poprzednia = t;
      klatka = requestAnimationFrame(krok);
    };
    const odswiez = () => {
      cancelAnimationFrame(klatka);
      if (!widoczny || wstrzymany || dotkniety || zatrzymany || !ruch.matches) return;
      // Gdy ktoś przewinął pasek sam, jedzie dalej od tego miejsca.
      if (Math.abs(el.scrollLeft - poz) > 2) poz = el.scrollLeft;
      poprzednia = performance.now();
      klatka = requestAnimationFrame(krok);
    };
    const pauza = sekcja.querySelector<HTMLButtonElement>("[data-pauza]");
    const zatrzymaj = (tak: boolean) => {
      zatrzymany = tak;
      pauza?.toggleAttribute("data-stoi", tak);
      pauza?.setAttribute("aria-label", tak ? "Wznów opinie" : "Zatrzymaj opinie");
      odswiez();
    };
    // Zwykłe przewijanie strony palcem po kartach tylko wstrzymuje pasek na chwilę.
    const poDotyku = () => {
      clearTimeout(odKiedy);
      odKiedy = window.setTimeout(() => {
        dotkniety = false;
        if (Math.abs(el.scrollLeft - poz) > 10) zatrzymaj(true);
        else odswiez();
      }, 400);
    };
    const wstrzymaj = (tak: boolean) => {
      wstrzymany = tak;
      odswiez();
    };
    const pusc = (e: PointerEvent) => {
      if (!chwyt) return;
      chwyt = null;
      el.removeAttribute("data-lapie");
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      if (!el.matches(":hover")) wstrzymaj(false);
    };

    const obserwator = new IntersectionObserver(
      ([w]) => {
        widoczny = w.isIntersecting;
        odswiez();
      },
      { threshold: 0.4 },
    );
    const nasluch = new AbortController();
    const na = { signal: nasluch.signal };
    window.addEventListener("resize", () => ustaw(), na);
    ruch.addEventListener("change", odswiez, na);
    sekcja.addEventListener("focusin", (e) => e.target !== pauza && wstrzymaj(true), na);
    sekcja.addEventListener("focusout", (e) => !sekcja.contains(e.relatedTarget as Node | null) && wstrzymaj(false), na);
    el.addEventListener("scrollend", () => Math.abs(zawin(el.scrollLeft) - el.scrollLeft) > 1 && ustaw(), na);
    el.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && wstrzymaj(true), na);
    el.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && !chwyt && wstrzymaj(false), na);
    pauza?.addEventListener("click", () => zatrzymaj(!zatrzymany), na);
    el.addEventListener("touchend", poDotyku, na);
    el.addEventListener("touchcancel", poDotyku, na);
    el.addEventListener("touchstart", () => {
      clearTimeout(odKiedy);
      dotkniety = true;
      odswiez();
    }, { ...na, passive: true });
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      chwyt = { x: e.clientX, od: el.scrollLeft };
      el.setPointerCapture(e.pointerId);
      el.setAttribute("data-lapie", "");
    }, na);
    el.addEventListener("pointermove", (e) => chwyt && ustaw(chwyt.od - (e.clientX - chwyt.x)), na);
    el.addEventListener("pointerup", pusc, na);
    el.addEventListener("pointercancel", pusc, na);
    el.addEventListener("lostpointercapture", pusc, na);
    ustaw();
    obserwator.observe(el);

    return () => {
      nasluch.abort();
      obserwator.disconnect();
      cancelAnimationFrame(klatka);
      clearTimeout(odKiedy);
      kopie.flat().forEach((k) => k.remove());
    };
  }, []);

  return (
    <ul
      ref={pasek}
      tabIndex={0}
      className={`cursor-grab data-lapie:cursor-grabbing data-lapie:select-none ${className}`}
      {...reszta}
    />
  );
}
