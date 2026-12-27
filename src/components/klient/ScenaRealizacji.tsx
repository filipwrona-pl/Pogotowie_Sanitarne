"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";
import { ustawWybor } from "@/lib/wybor";

// Ile zdjęć odsłona może być najwyżej za przewijaniem.
const MAX_OPOZNIENIE = 0.6;

const elementy = (tor: HTMLElement) => [...tor.querySelectorAll<HTMLElement>("[data-kadr]")];

// Droga przewijania, na której odsłaniają się zdjęcia. Postój na końcu to część toru `postoj` (0–1).
const droga = (tor: HTMLElement, postoj: number) => (tor.offsetHeight - window.innerHeight) * (1 - postoj);

// Scena przypięta: blok stoi, a każde kolejne zdjęcie [data-kadr] odsłania się od dołu na poprzednim.
// Zdjęcia się nie przesuwają, jedzie tylko krawędź odsłony (clip-path), równo z przewijaniem.
export function ScenaRealizacji({ postoj, start, ...reszta }: { postoj: number; start: string } & HTMLAttributes<HTMLDivElement>) {
  const tor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tor.current!;
    const zdjecia = elementy(el);
    const n = zdjecia.length - 1;
    let klatka = 0;
    let teraz = Number.NaN;
    let poprzedniCzas = 0;
    let ostatniaAktywna = -1;
    // Prawie liniowo, tylko z miękkim początkiem i końcem.
    const krzywa = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;
    const rysuj = (p: number) => {
      zdjecia.forEach((z, k) => {
        if (k === 0) return;
        const t = krzywa(Math.min(1, Math.max(0, (p - (k - 1)) / 0.9)));
        z.style.clipPath = `inset(${((1 - t) * 100).toFixed(3)}% 0 0 0)`;
      });
      const nr = Math.min(n, Math.round(p));
      if (nr !== ostatniaAktywna) {
        ostatniaAktywna = nr;
        ustawWybor(el, zdjecia[nr].dataset.kadr!);
      }
    };
    const licz = () => {
      klatka = 0;
      const cel = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / droga(el, postoj))) * n;
      // Bezwładność: odsłona dogania przewinięcie, więc kółko myszy nie szarpie.
      // Liczona z czasu, więc działa tak samo przy każdej liczbie klatek na sekundę.
      const czas = performance.now();
      const dt = Math.min(64, czas - poprzedniCzas);
      poprzedniCzas = czas;
      teraz = Number.isNaN(teraz) ? cel : teraz + (cel - teraz) * (1 - Math.exp(-dt / 160));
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
  }, [postoj]);

  return (
    <div
      ref={tor}
      data-stan={start}
      onClick={(e) => {
        const cel = (e.target as Element).closest<HTMLElement>("[data-przewin]")?.dataset.przewin;
        if (!cel) return;
        const el = e.currentTarget;
        const gora = el.getBoundingClientRect().top + window.scrollY;
        const czesc = Number(cel) / (elementy(el).length - 1);
        window.scrollTo({ top: gora + czesc * droga(el, postoj) + 2, behavior: "smooth" });
      }}
      {...reszta}
    />
  );
}
