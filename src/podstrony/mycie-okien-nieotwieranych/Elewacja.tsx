"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import s from "./style.module.css";

// Siatka okien wokół pola z tekstem. Linie siatki (k, r) są w style.module.css.
// Każde okno odsłania swój wycinek jednego nieba, więc umyte szyby składają się w całość.
type Podzial = "pion" | "poziom" | "skrzydlo" | "pietra";
type Okno = [x1: string, x2: string, y1: string, y2: string, podzial?: Podzial, samo?: number];

const DUZA: Okno[] = [
  ["k0", "k1", "r0", "r1"],
  ["k0", "k1", "r1", "r3", "poziom"],
  ["k0", "k1", "r3", "r5"],
  ["k0", "k1", "r5", "r6"],
  ["k1", "a1", "r0", "r1"],
  ["a1", "a2", "r0", "r1", "pion"],
  ["a2", "k2", "r0", "r1"],
  ["k1", "b1", "r5", "r6"],
  ["b1", "b2", "r5", "r6", "skrzydlo"],
  ["b2", "k2", "r5", "r6"],
  ["k2", "k3", "r0", "r1"],
  ["k2", "k3", "r1", "r3", "skrzydlo", 2],
  ["k2", "k3", "r3", "r4", "pion"],
  ["k2", "k3", "r4", "r6"],
  ["k3", "k4", "r0", "r2"],
  ["k3", "k4", "r2", "r5", "pietra", 1],
  ["k3", "k4", "r5", "r6"],
  ["k4", "k5", "r0", "r1"],
  ["k4", "k5", "r1", "r2", "pion", 3],
  ["k5", "k6", "r0", "r2"],
  ["k4", "k6", "r2", "r4", "skrzydlo", 4],
  ["k4", "k5", "r4", "r6"],
  ["k5", "k6", "r4", "r6", "poziom"],
];

const MALA: Okno[] = [
  ["p0", "p1", "q0", "q2", "poziom"],
  ["p0", "p1", "q2", "q3"],
  ["p1", "p2", "q0", "q1", "pion", 1],
  ["p1", "p2", "q1", "q3", "skrzydlo", 3],
  ["p2", "p3", "q0", "q3", "pietra", 2],
  ["p3", "p4", "q0", "q1"],
  ["p3", "p4", "q1", "q3", "poziom"],
];

export function Elewacja({ mala = false }: { mala?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const umyj = (cel: Element | null) => {
      const okno = cel?.closest<HTMLElement>("[data-okno]");
      if (okno && el.contains(okno)) okno.dataset.czyste = "";
    };
    // Palec po dotknięciu trzyma pierwsze okno, dlatego okno pod nim wyznacza położenie.
    const ruch = (e: PointerEvent) => umyj(document.elementFromPoint(e.clientX, e.clientY));
    el.addEventListener("pointermove", ruch, { passive: true });
    el.addEventListener("pointerdown", ruch, { passive: true });
    return () => {
      el.removeEventListener("pointermove", ruch);
      el.removeEventListener("pointerdown", ruch);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={`${s.elewacja} ${mala ? s.elewacjaMala : s.elewacjaDuza}`}>
      <div className={s.siatka}>
        {(mala ? MALA : DUZA).map(([x1, x2, y1, y2, podzial, samo]) => (
          <div
            key={x1 + y1}
            data-okno=""
            data-czyste={samo ? "" : undefined}
            className={s.okno}
            style={
              {
                "--x": `var(--${x1})`,
                "--x2": `var(--${x2})`,
                "--y": `var(--${y1})`,
                "--y2": `var(--${y2})`,
                "--d": samo ? `${400 + samo * 380}ms` : "0ms",
              } as CSSProperties
            }
          >
            <span className={s.brud} />
            <span className={s.sciagaczka} />
            {podzial && <span className={`${s.szprosy} ${s[podzial]}`} />}
          </div>
        ))}
      </div>
    </div>
  );
}
