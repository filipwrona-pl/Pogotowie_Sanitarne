import { Lisc } from "./Lisc";
import s from "./style.module.css";

// Położenie w procentach szerokości rynny; `m` zostaje także na telefonie.
const LISCIE: { x: number; kat: number; skala: number; dol: number; pelny?: boolean; m?: boolean }[] = [
  { x: 3, kat: -38, skala: 1, dol: 4, m: true },
  { x: 7.5, kat: 52, skala: 0.85, dol: -4, pelny: true },
  { x: 20, kat: 16, skala: 1.05, dol: 2, pelny: true, m: true },
  { x: 24, kat: -62, skala: 0.9, dol: -5 },
  { x: 38, kat: 34, skala: 0.95, dol: 3, m: true },
  { x: 52, kat: -20, skala: 1.1, dol: 5 },
  { x: 55.5, kat: 40, skala: 0.95, dol: 2, pelny: true, m: true },
  { x: 71, kat: -70, skala: 1, dol: -5 },
  { x: 79, kat: 24, skala: 0.9, dol: 0, m: true },
  { x: 86, kat: -34, skala: 1.05, dol: 4, pelny: true, m: true },
  { x: 90, kat: 58, skala: 0.95, dol: 1, m: true },
  { x: 95, kat: -12, skala: 1, dol: 3 },
];

// Rynna nad pierwszym ekranem z lejem, od którego zaczyna się rura. Raz po wczytaniu spadają do niej liście.
export function RynnaGora() {
  return (
    <div aria-hidden="true" className={s.gora}>
      {LISCIE.map((l, i) => (
        <span
          key={l.x}
          className={`${s.lisc} ${l.m ? "" : "max-sm:hidden"}`}
          style={{ left: `${l.x}%`, bottom: `calc(100% - 20px + ${l.dol}px)`, animationDelay: `${200 + ((i * 5) % 12) * 65}ms` }}
        >
          <svg viewBox="-24 -24 48 48" width="48" height="48">
            <Lisc x={0} y={0} kat={l.kat} skala={l.skala} pelny={l.pelny} />
          </svg>
        </span>
      ))}
      <span className={s.koryto}>
        <span className={s.wodaPozioma} />
      </span>
      <span className={s.hak} style={{ left: "14%" }} />
      <span className={s.hak} style={{ left: "46%" }} />
      <span className={s.hak} style={{ left: "77%" }} />
      <svg className={s.lej} viewBox="0 0 60 46" preserveAspectRatio="none">
        <path d="M1.5 0H58.5L42 44H18Z" />
      </svg>
    </div>
  );
}
