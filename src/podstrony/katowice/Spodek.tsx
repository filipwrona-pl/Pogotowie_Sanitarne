import type { CSSProperties } from "react";
import * as g from "./geometria";
import styl from "./style.module.css";

// Rysunek Spodka na pierwszym ekranie. Światła na obwodzie zapalają się raz, jedno po drugim.
export function Spodek() {
  return (
    <div className={styl.scena}>
      <svg viewBox={`0 0 ${g.SZER} ${g.WYS}`} className={styl.rysunek} role="img" aria-label="Rysunek katowickiego Spodka">
      <g className={styl.bryla}>
        <path d={g.TARAS} className={styl.gruba} />
        <path d={g.TARAS_LINIE + g.SLUPY} className={styl.cienka} />
        <path d={g.HOL} className={styl.srednia} />
        <path d={g.HOL_LINIE} className={styl.cienka} />
        <path d={g.SZYBY} className={styl.drobna} />
        <path d={g.MISA} className={styl.srednia} />
        <path d={g.LUSKI[0]} className={styl.drobna} />
        <path d={g.LUSKI[1]} className={styl.drobna} />
        <path d={g.OKAP} className={styl.gruba} />
        <path d={g.MISA_GORA + g.ZEBRA} className={styl.cienka} />
        <path d={g.KRAWEDZ} className={styl.srednia} />
      </g>
      <g className={styl.linie}>
        <path d={g.PAS} className={styl.srednia} />
        <path d={g.LINY[0]} className={styl.drobna} />
        <path d={g.LINY[1]} className={`${styl.drobna} ${styl.odTabletu}`} />
      </g>
      <g className={styl.swiatla}>
        {g.SWIATLA.map((s) => (
          <path key={s.i} d={s.d} style={{ "--i": s.i } as CSSProperties} />
        ))}
      </g>
      <g className={styl.kopula}>
        <path d={g.KOPULA_ZARYS} className={styl.gruba} />
        <path d={g.KOPULA_ZEBRA} className={styl.cienka} />
        <path d={g.KOPULA_OKNA} className={styl.srednia} />
      </g>
    </svg>
    </div>
  );
}
