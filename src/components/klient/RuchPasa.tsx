"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// Postęp przewijania pasa zdjęć w zmiennej --p (0–1) i skala początkowa środkowego zdjęcia w --s0.
export function RuchPasa({ szerokosc, className, children }: { szerokosc: number; className: string; children: ReactNode }) {
  const sekcja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = sekcja.current;
    const b = s?.firstElementChild as HTMLElement | undefined;
    if (!s || !b) return;
    const ruch = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );
    let klatka = 0;
    let teraz = -1; // wygładzona wartość, dociąga do celu w każdej klatce

    const licz = () => {
      klatka = 0;
      // Skala, przy której całe zdjęcie mieści się w środkowej ramce na starcie.
      s.style.setProperty(
        "--s0",
        Math.max(szerokosc / 100, 300 / Math.max(300, b.offsetHeight)).toFixed(4),
      );
      if (!ruch.matches) {
        teraz = -1;
        s.style.setProperty("--p", "0");
        return;
      }
      const gora = parseFloat(getComputedStyle(b).top) || 0;
      const r = s.getBoundingClientRect();
      const droga = r.height - b.offsetHeight;
      // Na niskich oknach pas dochodzi do nagłówka już na starcie, więc ruch liczy się od góry strony.
      const start = Math.max(0, r.top + window.scrollY - gora);
      const koniec = r.top + window.scrollY - gora + droga;
      const x = Math.min(1, Math.max(0, (window.scrollY - start) / Math.max(1, koniec - start)));
      // Lekka bezwładność: obraz dociąga za przewijaniem zamiast skakać z kółkiem myszy.
      teraz = teraz < 0 ? x : teraz + (x - teraz) * 0.16;
      if (Math.abs(x - teraz) < 0.0005) teraz = x;
      else klatka = requestAnimationFrame(licz);
      // Miękki start i koniec (smoothstep).
      s.style.setProperty("--p", (teraz * teraz * (3 - 2 * teraz)).toFixed(4));
    };
    const naPrzewijanie = () => {
      if (!klatka) klatka = requestAnimationFrame(licz);
    };

    licz();
    window.addEventListener("scroll", naPrzewijanie, { passive: true });
    window.addEventListener("resize", naPrzewijanie);
    ruch.addEventListener("change", licz);
    return () => {
      cancelAnimationFrame(klatka);
      window.removeEventListener("scroll", naPrzewijanie);
      window.removeEventListener("resize", naPrzewijanie);
      ruch.removeEventListener("change", licz);
    };
  }, [szerokosc]);

  return (
    <div ref={sekcja} className={className} style={{ "--p": 0 } as CSSProperties}>
      {children}
    </div>
  );
}
