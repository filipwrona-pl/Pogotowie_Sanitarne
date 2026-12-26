"use client";

import { useEffect, useRef, type ReactNode } from "react";
import s from "./style.module.css";

// Ustawia data-raz="graj" raz, gdy element wchodzi na ekran. Ruch opisuje style.module.css.
// Bez skryptu i przy ograniczonym ruchu zostaje stan spoczynku.
export function Raz({ children, className = "", ukryte = false }: { children: ReactNode; className?: string; ukryte?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting) return;
        el.dataset.raz = "graj";
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    obserwator.observe(el);
    return () => obserwator.disconnect();
  }, []);

  return (
    <div ref={ref} data-bez-pojaw aria-hidden={ukryte || undefined} className={className}>
      {children}
    </div>
  );
}

// Odcinek rury spustowej na całą wysokość sekcji. Położenie i grubość: --rx i --rw.
export function Rura({ className = "" }: { className?: string }) {
  return (
    <Raz ukryte className={`${s.rura} ${className}`}>
      <span className={s.rdzen}>
        <span className={s.woda} />
      </span>
      <span className={s.obejma} style={{ top: "22%" }} />
      <span className={s.obejma} style={{ top: "74%" }} />
    </Raz>
  );
}
