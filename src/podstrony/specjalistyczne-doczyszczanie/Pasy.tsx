"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { bezSierot } from "@/lib/tekst";
import s from "./style.module.css";

export type Material = {
  nazwa: string;
  zbiera: string;
  nieRob: string;
  zapytamy: string;
  srodek: number; // środek rysunku widoczny w zwiniętym pasie, px
  gora: number; // przesunięcie rysunku w górę na telefonie, px
  rysunek: ReactNode;
  brud: ReactNode;
};

const KOMPUTER = "(min-width: 1024px)";

// Pięć pasów materiałów. Na komputerze otwarty jest zawsze jeden, na telefonie każdy rozwija się osobno,
// żeby zwijanie poprzedniego nie przesuwało strony.
export function Pasy({ materialy }: { materialy: Material[] }) {
  const [otwarte, setOtwarte] = useState([0]);
  const przyciski = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia(KOMPUTER);
    const jeden = () => mq.matches && setOtwarte((o) => [o.at(-1) ?? 0]);
    mq.addEventListener("change", jeden);
    return () => mq.removeEventListener("change", jeden);
  }, []);

  function wybierz(i: number) {
    if (window.matchMedia(KOMPUTER).matches) setOtwarte([i]);
    else setOtwarte((o) => (o.includes(i) ? o.filter((n) => n !== i) : [...o, i]));
  }

  function klawisz(e: KeyboardEvent, i: number) {
    const krok = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!krok) return;
    e.preventDefault();
    const nowy = (i + krok + materialy.length) % materialy.length;
    przyciski.current[nowy]?.focus();
    if (window.matchMedia(KOMPUTER).matches) setOtwarte([nowy]);
  }

  return (
    <ul className={s.pasy} data-bez-pojaw>
      {materialy.map((m, i) => {
        const otwarty = otwarte.includes(i);
        return (
          <li
            key={m.nazwa}
            className={s.pas}
            data-otwarty={otwarty || undefined}
            data-za={i > (otwarte.at(-1) ?? 0) || undefined}
            style={{ "--i": i, "--srodek": m.srodek, "--gora": m.gora } as CSSProperties}
          >
            <div aria-hidden="true" className={s.obraz}>
              <svg viewBox="0 0 800 600" className={s.rysunek}>
                {m.rysunek}
              </svg>
              <div className={s.nalot}>
                <span className={s.film} />
                <svg viewBox="0 0 800 600" className={s.rysunek}>
                  {m.brud}
                </svg>
                <span className={s.raster} />
              </div>
              <span className={s.krawedz} />
            </div>
            <h3 className={s.tytul}>
              <button
                ref={(el) => {
                  przyciski.current[i] = el;
                }}
                type="button"
                aria-expanded={otwarty}
                aria-controls={`material-${i}`}
                onClick={() => wybierz(i)}
                onKeyDown={(e) => klawisz(e, i)}
                className={s.przycisk}
              >
                <span className={s.etykieta}>
                  {m.nazwa}
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M5 12h14" />
                    <path d="M12 5v14" className={s.pion} />
                  </svg>
                </span>
              </button>
            </h3>
            <div id={`material-${i}`} className={s.panel}>
              <div className={s.karta}>
                <p aria-hidden="true" className={s.nazwa}>
                  {m.nazwa}
                </p>
                <dl>
                  <div>
                    <dt>Co się zbiera</dt>
                    <dd>{bezSierot(m.zbiera)}</dd>
                  </div>
                  <div>
                    <dt>Czego nie robić</dt>
                    <dd>{bezSierot(m.nieRob)}</dd>
                  </div>
                  <div>
                    <dt>O co zapytamy</dt>
                    <dd>{bezSierot(m.zapytamy)}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
