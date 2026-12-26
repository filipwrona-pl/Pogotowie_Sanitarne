"use client";

import { Fragment, useState, type ReactNode } from "react";
import s from "./style.module.css";

// Jedno duże zdanie, w którym każdą usługę można wskazać. Szczegół stoi obok, a na telefonie pod zdaniem.
export function Zdanie({ czesci, szczegoly }: { czesci: { przed: string; fraza: number; po: string }[]; szczegoly: { fraza: string; tresc: ReactNode }[] }) {
  const [aktywna, setAktywna] = useState(0);

  return (
    <div data-bez-pojaw className={s.zdanieUklad}>
      <p className={s.zdanie}>
        {czesci.map(({ przed, fraza, po }) => {
          // Jednoliterowe „i” i znak przestankowy zostają w tej samej linii co fraza.
          const spojnik = przed === "i ";
          return (
            <Fragment key={fraza}>
              {spojnik ? przed.slice(0, -2) : przed}
              <span className={s.razem}>
                {spojnik ? "i " : ""}
                <button
                  type="button"
                  aria-pressed={fraza === aktywna}
                  onClick={() => setAktywna(fraza)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setAktywna(fraza)}
                  className={s.fraza}
                >
                  {szczegoly[fraza].fraza}
                </button>
                {po}
              </span>{" "}
            </Fragment>
          );
        })}
      </p>
      <div className={s.szczegoly} aria-live="polite">
        {szczegoly.map((x, i) => (
          <div key={x.fraza} data-widoczny={i === aktywna} className={s.opis}>
            {x.tresc}
          </div>
        ))}
      </div>
    </div>
  );
}
