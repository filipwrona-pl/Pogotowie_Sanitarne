"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

// Akapit ciemnieje litera po literze w miarę czytania: przejście robi maska na elementach [data-slowo].
// Raz odczytane słowo zostaje czarne, także po cofnięciu strony.
const BLADY = 0.58; // kontrast z tłem co najmniej 4,5:1
const MIEKKOSC = 4; // ile liter naraz jest w trakcie ciemnienia

export function Ciemnienie({ odTabletu, ...reszta }: { odTabletu: boolean } & HTMLAttributes<HTMLParagraphElement>) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (odTabletu && !window.matchMedia("(min-width: 768px)").matches) return;
    const slowa = [...el.querySelectorAll<HTMLElement>("[data-slowo]")];
    // Pozycja początku każdego słowa liczona w literach.
    let razem = 0;
    const miejsca = slowa.map((s) => {
      const start = razem;
      const ile = s.textContent?.length ?? 1;
      razem += ile + 1;
      return { start, ile };
    });
    let klatka = 0;
    let teraz = 0;
    // Następny akapit czeka, aż poprzedni zostanie doczytany.
    const poprzedni = el.previousElementSibling;
    el.dataset.czyta = "";

    const licz = () => {
      klatka = 0;
      const czeka = poprzedni?.hasAttribute("data-czyta");
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      // Start: góra akapitu na 88% ekranu. Koniec: jego dół na 62%, czyli przed środkiem.
      const droga = h * 0.26 + r.height;
      const cel = czeka
        ? teraz
        : Math.min(1, Math.max(teraz, (h * 0.88 - r.top) / droga));
      teraz += (cel - teraz) * 0.16;
      if (cel - teraz < 0.002) teraz = cel;
      else klatka = requestAnimationFrame(licz);
      const czolo = teraz * (razem + MIEKKOSC);
      slowa.forEach((s, i) => {
        const { start, ile } = miejsca[i];
        const koncowka = czolo - start; // ile liter od początku słowa doszła czerń
        const gotowe = koncowka >= ile + MIEKKOSC;
        const wTrakcie = koncowka > 0 && !gotowe;
        s.style.opacity = koncowka <= 0 ? String(BLADY) : "";
        s.style.maskImage = wTrakcie
          ? `linear-gradient(90deg, #000 ${(((koncowka - MIEKKOSC) / ile) * 100).toFixed(1)}%, rgb(0 0 0 / ${BLADY}) ${((koncowka / ile) * 100).toFixed(1)}%)`
          : "";
      });
      if (teraz === 1) {
        koniec();
        el.nextElementSibling?.dispatchEvent(new Event("czytaj"));
      }
    };
    const naPrzewijanie = () => {
      if (!klatka) klatka = requestAnimationFrame(licz);
    };
    const koniec = () => {
      delete el.dataset.czyta;
      el.removeEventListener("czytaj", naPrzewijanie);
      window.removeEventListener("scroll", naPrzewijanie);
      window.removeEventListener("resize", naPrzewijanie);
    };
    el.addEventListener("czytaj", naPrzewijanie);
    window.addEventListener("scroll", naPrzewijanie, { passive: true });
    window.addEventListener("resize", naPrzewijanie);
    licz();
    return () => {
      koniec();
      cancelAnimationFrame(klatka);
      slowa.forEach((s) => {
        s.style.opacity = "";
        s.style.maskImage = "";
      });
    };
  }, [odTabletu]);

  return <p ref={ref} {...reszta} />;
}
