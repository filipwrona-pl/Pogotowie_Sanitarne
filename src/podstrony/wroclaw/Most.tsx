import { useId, type CSSProperties } from "react";
import { rysunek, WODA, zmarszczki } from "./rysunek";
import s from "./style.module.css";

const LUSTRO = -WODA * 10;

// Odbicie widać tylko w poziomych smugach, coraz cieńszych z dala od mostu.
const smugi = (glebokosc: number) =>
  Array.from({ length: Math.ceil(glebokosc / 7) }, (_, i) => `M-830 ${LUSTRO + i * 7}h1660v${(4.6 - i * 0.09).toFixed(1)}h-1660z`).join("");

// Cały most albo jego połowa na telefonie.
const KADRY = {
  caly: { viewBox: "-830 -222 1660 462", opis: "Rysunek Mostu Grunwaldzkiego nad Odrą" },
  lewa: { viewBox: "-775 -222 775 372", opis: "Rysunek lewej połowy Mostu Grunwaldzkiego" },
} as const;

export function Most({ kadr = "caly", className = "" }: { kadr?: keyof typeof KADRY; className?: string }) {
  const id = useId();
  const strony = rysunek.pylony.map((p, i) => ({ p, i })).filter(({ i }) => kadr === "caly" || !i);
  const { viewBox, opis } = KADRY[kadr];
  const glebokosc = kadr === "caly" ? 165 : 88;

  const wieszaki = (lista: string[]) =>
    lista.map((d, i) => <path key={d} d={d} className={s.wieszak} style={{ "--i": i } as CSSProperties} />);

  return (
    <svg viewBox={viewBox} fill="none" role="img" aria-label={opis} className={`${s.most} ${kadr === "caly" ? "" : s.polowa} ${className}`}>
      <defs>
        {strony.map(({ p, i }) => (
          <clipPath key={i} id={`${id}o${i}`}>
            <path d={p.otwor} />
          </clipPath>
        ))}
        <linearGradient id={`${id}g`} x1="0" y1={LUSTRO} x2="0" y2={LUSTRO + glebokosc} gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="-830" y={LUSTRO} width="1660" height={glebokosc}>
          <path d={smugi(glebokosc)} stroke="none" fill={`url(#${id}g)`} />
        </mask>
      </defs>

      {strony.map(({ p, i }) => (
        <g key={i} className={i ? s.pylonPrawy : s.pylonLewy}>
          <path d={p.odciagiDaleko} className={s.dalekie} />
          <path d={`${p.sciana}${p.otwor}`} fillRule="evenodd" className={`${s.mur} ${s.sciana}`} />
          <path d={p.gzyms} className={s.fuga} />
          <path d={p.glebia} clipPath={`url(#${id}o${i})`} className={s.fuga} />
        </g>
      ))}

      <path d={rysunek.poreczDaleko} className={s.dalekie} />
      <g className={s.dalekie}>{wieszaki(rysunek.wieszakiDaleko)}</g>
      {rysunek.pasmaDaleko.map((d) => (
        <path key={d} d={d} pathLength={1} className={`${s.pasmo} ${s.pasmoDalekie}`} />
      ))}

      <g id={`${id}b`}>
        {strony.map(({ p, i }) => (
          <g key={i} className={i ? s.pylonPrawy : s.pylonLewy}>
            <path d={p.odciagi} className={s.odciag} />
            <path d={p.lico} className={s.mur} />
            <path d={p.fugi} className={s.fuga} />
            <path d={p.spoiny} className={`${s.fuga} ${s.spoiny}`} />
            <path d={p.okno} className={s.okno} />
          </g>
        ))}
        <path d={rysunek.kratownica} className={s.krata} />
        <path d={rysunek.pasy} className={s.pasy} />
        {wieszaki(rysunek.wieszaki)}
        {rysunek.pasma.map((d) => (
          <path key={d} d={d} pathLength={1} className={s.pasmo} />
        ))}
      </g>

      <g mask={`url(#${id}m)`} className={s.odbicie}>
        <use href={`#${id}b`} transform={`matrix(1 0 0 -1 0 ${LUSTRO * 2})`} />
      </g>
      <path d={zmarszczki} className={s.zmarszczki} />
      {strony.map(({ p, i }) => (
        <g key={i} className={i ? s.pylonPrawy : s.pylonLewy}>
          <path d={p.nabrzeze} className={s.nabrzeze} />
          <path d={p.mur} className={s.fuga} />
        </g>
      ))}
    </svg>
  );
}

// Most na pierwszym ekranie rysuje się raz po wczytaniu. Na telefonie mieści się jego połowa.
export function MostHero() {
  return (
    <div data-rysuj="graj" className={s.przeslo}>
      <Most className="max-sm:hidden!" />
      <Most kadr="lewa" className="sm:hidden!" />
    </div>
  );
}
