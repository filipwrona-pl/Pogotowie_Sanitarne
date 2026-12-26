"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Uruchamia rysowanie mostu raz, gdy wchodzi na ekran. Bez skryptu i przy ograniczonym ruchu most jest gotowy od razu.
export function Wejscie({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.rysuj = "czeka";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting && w.boundingClientRect.top >= 0) return;
        el.dataset.rysuj = "graj";
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.rysuj;
    };
  }, []);

  return (
    <div ref={ref} data-bez-pojaw className={className}>
      {children}
    </div>
  );
}
