import type { CSSProperties } from "react";
import s from "./style.module.css";
import { Zmywanie } from "./Zmywanie";

const PASY = 10;

// Napis znika pasami od lewej do prawej, raz po wejściu na ekran i po kliknięciu. Zostaje czysta ściana.
export function NapisHero() {
  return (
    <Zmywanie>
      <div className={s.kadr}>
        {Array.from({ length: PASY }, (_, i) => (
          <div key={i} className={s.pas} style={{ "--i": i } as CSSProperties}>
            <svg viewBox="-60 20 1660 600" preserveAspectRatio="xMidYMin meet" focusable="false">
              <use href="#graf-napis" />
            </svg>
          </div>
        ))}
      </div>
    </Zmywanie>
  );
}
