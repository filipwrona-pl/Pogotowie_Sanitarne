"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// Zdjęcie wyskakuje raz, gdy czytelnik jest już przy tekście.
// Miejsce na nie jest zarezerwowane od początku, więc tekst się nie przesuwa.
// Bez skryptu i przy ograniczonym ruchu zdjęcie po prostu widać.
export function ZdjecieNagle({
  children,
  kat = 3,
  className = "",
}: {
  children: ReactNode;
  kat?: number; // przechylenie na komputerze, w stopniach
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Już na ekranie albo nad nim (np. odświeżenie w połowie strony): nic nie chowamy.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset.nagle = "czeka";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        // Przy szybkim przewinięciu zdjęcie może od razu znaleźć się nad ekranem.
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        el.dataset.nagle = "jest";
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -42% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.nagle;
    };
  }, []);

  return (
    <div
      ref={ref}
      data-bez-pojaw
      className={`zdjecie-nagle ${className}`}
      style={{ "--kat": `${kat}deg` } as CSSProperties}
    >
      {children}
    </div>
  );
}
