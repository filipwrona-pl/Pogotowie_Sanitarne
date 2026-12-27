"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Ruch zdjęć i hasła na początku strony „O nas”, sterowany przewijaniem. Układ: .poczatek w globals.css.
const od0do1 = (x: number) => Math.min(1, Math.max(0, x));

export function ScenaPoczatku({ children }: { children: ReactNode }) {
  const scena = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = scena.current;
    const k = s?.querySelector<HTMLElement>(".poczatek-kadr");
    if (!s || !k) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const odTabletu = window.matchMedia("(min-width: 768px)");
    let klatka = 0;
    let p = -1;
    let c = -1;
    const licz = () => {
      klatka = 0;
      if (!odTabletu.matches) return;
      const h = window.innerHeight;
      const gora = s.getBoundingClientRect().top / h; // 1: scena zaraz pod ekranem, 0: kadr staje
      const celP = od0do1((0.74 - gora) / 0.74);
      const celC = od0do1((0.14 - gora) / 0.36);
      // Lekka bezwładność zamiast skakania z kółkiem myszy.
      p = p < 0 ? celP : p + (celP - p) * 0.16;
      c = c < 0 ? celC : c + (celC - c) * 0.16;
      if (Math.abs(celP - p) < 0.0008) p = celP;
      if (Math.abs(celC - c) < 0.0008) c = celC;
      if (p !== celP || c !== celC) klatka = requestAnimationFrame(licz);
      k.style.setProperty("--p", (p * p * (3 - 2 * p)).toFixed(4));
      k.style.setProperty("--c", c.toFixed(4));
    };
    const popros = () => {
      if (!klatka) klatka = requestAnimationFrame(licz);
    };
    licz();
    window.addEventListener("scroll", popros, { passive: true });
    window.addEventListener("resize", popros);

    // Linijki hasła wysuwają się spod maski, gdy wchodzą od dołu ekranu.
    const linie = [...s.querySelectorAll<HTMLElement>(".poczatek-linia")];
    const obserwator = new IntersectionObserver(
      (wpisy) =>
        wpisy.forEach((w) => {
          const nizej = !w.isIntersecting && w.boundingClientRect.top > 0;
          w.target.toggleAttribute("data-czeka", nizej);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.2 },
    );
    linie.forEach((l) => obserwator.observe(l));

    return () => {
      cancelAnimationFrame(klatka);
      window.removeEventListener("scroll", popros);
      window.removeEventListener("resize", popros);
      obserwator.disconnect();
      linie.forEach((l) => l.removeAttribute("data-czeka"));
    };
  }, []);

  return (
    <div ref={scena} className="poczatek-scena">
      {children}
    </div>
  );
}
