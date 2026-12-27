import type { CSSProperties } from "react";
import s from "./style.module.css";
import { Zmywanie } from "./Zmywanie";

const PASY = 10;
const KADRY = [
  { id: "poziom", viewBox: "-60 20 1660 600", href: "#graf-napis", klasa: s.kadrPoziom },
  { id: "pion", viewBox: "-20 0 1120 1050", href: null, klasa: s.kadrPion },
];

function Napis({ kadr }: { kadr: (typeof KADRY)[number] }) {
  return (
    <svg viewBox={kadr.viewBox} preserveAspectRatio="xMidYMin meet" focusable="false">
      {kadr.href ? (
        <use href={kadr.href} />
      ) : (
        <>
          <use href="#graf-pion-mgla" />
          <use href="#graf-pion" />
        </>
      )}
    </svg>
  );
}

// Napis znika pasami od lewej do prawej, raz po wczytaniu i po kliknięciu. Pod nim zostaje blady ślad.
export function NapisHero() {
  return (
    <Zmywanie>
      {KADRY.map((kadr) => (
        <div key={kadr.id} className={`${s.kadr} ${kadr.klasa}`}>
          <div className={s.slad}>
            <Napis kadr={kadr} />
          </div>
          <div>
            {Array.from({ length: PASY }, (_, i) => (
              <div key={i} className={s.pas} style={{ "--i": i } as CSSProperties}>
                <Napis kadr={kadr} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </Zmywanie>
  );
}
