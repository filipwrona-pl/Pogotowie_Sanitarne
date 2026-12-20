"use client";

import { useEffect } from "react";

// Każdy element treści pojawia się miękko, gdy wchodzi na ekran.
// Treść jest w HTML od początku (SEO): chowamy tylko to, co jest jeszcze poniżej ekranu,
// więc nic nie miga przy wczytaniu. Przy ograniczonym ruchu nic nie chowamy.
const WYBOR = [
  "main h2",
  "main h3",
  "main p",
  "main li",
  "main dl > div",
  "main form",
  "main .przycisk",
  "main .zdjecie-zoom",
  "main [data-pojaw]",
  "footer nav",
  "footer .wrap > div",
  "footer .wrap > p",
].join(",");

const POMIN = "[data-bez-pojaw], header, #menu-mobilne, #kontakt form";

export function Pojawianie() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Wejście z kotwicą (np. #kontakt) albo skok do kotwicy: nic nie chowamy, cel ma być od razu gotowy.
    if (window.location.hash) return;

    const wybrane: HTMLElement[] = [];
    const zbior = new Set<Element>();
    for (const el of document.querySelectorAll<HTMLElement>(WYBOR)) {
      if (el.closest(POMIN)) continue;
      // bez zagnieżdżeń: jeśli przodek już się pojawia, dziecko pojawia się razem z nim
      let przodek = el.parentElement;
      let zagniezdzony = false;
      while (przodek) {
        if (zbior.has(przodek)) {
          zagniezdzony = true;
          break;
        }
        przodek = przodek.parentElement;
      }
      if (zagniezdzony) continue;
      zbior.add(el);
      wybrane.push(el);
    }

    const wysokosc = window.innerHeight;
    const doPokazania = wybrane.filter((el) => el.getBoundingClientRect().top > wysokosc * 0.92);
    doPokazania.forEach((el) => el.classList.add("pojaw-start"));

    const pokaz = (el: HTMLElement, opoznienie: number) => {
      el.style.transitionDelay = `${opoznienie}ms`;
      el.classList.add("pojaw-wejscie");
      el.classList.remove("pojaw-start");
      window.setTimeout(() => {
        el.classList.remove("pojaw-wejscie");
        el.style.transitionDelay = "";
      }, 750 + opoznienie);
    };

    // Sprawdzamy pozycję przy każdym przewinięciu (raz na klatkę). Element, który już minął
    // ekran przy szybkim przewijaniu, pokazujemy od razu, żeby nic nie zostało schowane.
    let czekajace = doPokazania.slice();
    let klatka = 0;
    const sprawdz = () => {
      klatka = 0;
      const dol = window.innerHeight * 0.94;
      const naEkranie: { el: HTMLElement; top: number; left: number }[] = [];
      czekajace = czekajace.filter((el) => {
        const r = el.getBoundingClientRect();
        if (r.top >= dol) return true;
        if (r.bottom < 0) pokaz(el, 0);
        else naEkranie.push({ el, top: r.top, left: r.left });
        return false;
      });
      naEkranie
        .sort((a, b) => a.top - b.top || a.left - b.left)
        .forEach(({ el }, i) => pokaz(el, Math.min(i * 70, 420)));
      if (!czekajace.length) koniec();
    };
    const naPrzewijanie = () => {
      if (!klatka) klatka = requestAnimationFrame(sprawdz);
    };
    const koniec = () => {
      window.removeEventListener("scroll", naPrzewijanie);
      window.removeEventListener("resize", naPrzewijanie);
      document.removeEventListener("click", naKlik);
      window.removeEventListener("hashchange", naKotwice);
    };
    // Kliknięcie w link do sekcji (np. „Poproś o kontakt”): pokazujemy wszystko od razu,
    // żeby formularz nie dojeżdżał rozmyty po przewinięciu.
    const naKotwice = () => {
      czekajace.forEach((el) => el.classList.remove("pojaw-start"));
      czekajace = [];
      koniec();
    };
    const naKlik = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"], a[href^="/#"]');
      if (a) naKotwice();
    };
    document.addEventListener("click", naKlik);
    window.addEventListener("hashchange", naKotwice);
    window.addEventListener("scroll", naPrzewijanie, { passive: true });
    window.addEventListener("resize", naPrzewijanie);

    return () => {
      koniec();
      cancelAnimationFrame(klatka);
      doPokazania.forEach((el) => el.classList.remove("pojaw-start", "pojaw-wejscie"));
    };
  }, []);

  return null;
}
