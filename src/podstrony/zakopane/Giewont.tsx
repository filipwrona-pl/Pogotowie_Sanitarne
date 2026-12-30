import type { CSSProperties } from "react";
import { Domy } from "./Domy";
import { GRAN, SZER, TYL, y, ZBOCZA } from "./gran";
import s from "./style.module.css";

const SZCZYTY = [
  { nazwa: "Długi Giewont", m: 1867, x: 622 },
  { nazwa: "Wielki Giewont", m: 1895, x: 758, glowny: true },
  { nazwa: "Mały Giewont", m: 1728, x: 962 },
];
const KRZYZ = { x: 758, y: y(1895) };
const DOL = 480;

const doDolu = (d: string) => `${d}V${DOL}H0Z`;
const procent = (v: number, z: number) => `${((v / z) * 100).toFixed(2)}%`;

// Grań Giewontu widziana z Zakopanego. Rysuje się raz po wczytaniu, od lewej do prawej.
export function Giewont() {
  return (
    <div className={`${s.widok} na-linii`}>
      <div className={s.scena}>
        <svg
          viewBox={`0 0 ${SZER} ${DOL}`}
          fill="none"
          role="img"
          aria-label="Rysunek grani Giewontu widzianej z Zakopanego, przed nią niższe grzbiety i domy z dachami w stylu zakopiańskim"
        >
          <path className={s.tyl} d={TYL} />
          <g className={s.gran}>
            <path className={s.masyw} d={doDolu(GRAN)} />
            <path className={s.linia} d={GRAN} />
          </g>
          <path className={s.krzyz} d={`M${KRZYZ.x} ${KRZYZ.y + 1}v-22m-6 7h12`} />
          <g className={s.zbocza}>
            {ZBOCZA.map((d, i) => (
              <g key={i} style={{ "--i": i } as CSSProperties}>
                <path className={s.masyw} d={doDolu(d)} />
                <path d={d} />
              </g>
            ))}
          </g>
          <g className={s.domy} transform={`translate(0 ${DOL})`}>
            <Domy />
          </g>
        </svg>
        {SZCZYTY.map((p) => (
          <span
            key={p.nazwa}
            aria-hidden="true"
            className={`${s.szczyt} ${p.glowny ? s.glowny : ""}`}
            style={{ left: procent(p.x, SZER), top: procent(y(p.m), DOL) }}
          >
            {p.nazwa} <span className="liczby">{p.m} m</span>
          </span>
        ))}
      </div>
    </div>
  );
}
