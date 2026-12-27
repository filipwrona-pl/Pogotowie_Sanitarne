"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

// Zaznacza link do rozdziału, który jest teraz pod nagłówkiem strony (aria-current).
export function BiezacyRozdzial(p: HTMLAttributes<HTMLOListElement>) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const linki = [...ref.current!.querySelectorAll<HTMLAnchorElement>("a")];
    let klatka = 0;
    const sprawdz = () => {
      klatka = 0;
      const biezacy =
        linki.findLast((a) => (document.getElementById(a.hash.slice(1))?.getBoundingClientRect().top ?? Infinity) <= 160) ??
        linki[0];
      linki.forEach((a) => (a === biezacy ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current")));
    };
    const naPrzewijanie = () => {
      if (!klatka) klatka = requestAnimationFrame(sprawdz);
    };
    window.addEventListener("scroll", naPrzewijanie, { passive: true });
    naPrzewijanie();
    return () => {
      window.removeEventListener("scroll", naPrzewijanie);
      cancelAnimationFrame(klatka);
    };
  }, []);

  return <ol ref={ref} {...p} />;
}
