import type { CSSProperties, ReactNode } from "react";
import { bezSierot } from "@/lib/tekst";
import { Rozwijanie } from "./Rozwijanie";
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

// Pięć pasów materiałów, na start otwarty pierwszy.
export function Pasy({ materialy }: { materialy: Material[] }) {
  return (
    <Rozwijanie className={s.pasy} data-bez-pojaw>
      {materialy.map((m, i) => (
          <li
            key={m.nazwa}
            className={s.pas}
            data-otwarty={i ? undefined : ""}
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
                type="button"
                aria-expanded={!i}
                aria-controls={`material-${i}`}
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
      ))}
    </Rozwijanie>
  );
}
