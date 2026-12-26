import { Raz } from "./Rura";
import s from "./style.module.css";

const ZIEMIA = 300;
// Budynki od lewej: x, szerokość, wysokość, piętra, okna w rzędzie, położenie rur.
const BLOKI = [
  { x: 40, w: 270, h: 246, p: 5, o: 6, rury: [40, 175, 310] },
  { x: 372, w: 350, h: 190, p: 4, o: 8, rury: [372, 547, 722] },
  { x: 784, w: 230, h: 246, p: 5, o: 5, rury: [784, 1014] },
];

// Kilka budynków przy jednej ulicy: ściany cienką linią, rynny i rury zieloną.
export function Bloki() {
  return (
    <Raz ukryte className={s.bloki}>
      <svg viewBox="0 0 1060 300" preserveAspectRatio="xMinYMax slice" fill="none">
        {BLOKI.map((b) => {
          const gora = ZIEMIA - b.h;
          const pietro = (b.h - 24) / b.p;
          const kol = b.w / b.o;
          return (
            <g key={b.x}>
              <path className={s.mur} d={`M${b.x} ${gora}V${ZIEMIA}M${b.x + b.w} ${gora}V${ZIEMIA}M${b.x} ${gora}H${b.x + b.w}`} />
              <path
                className={s.okna}
                d={Array.from({ length: b.p * b.o }, (_, i) => {
                  const wx = b.x + (i % b.o) * kol + kol / 2 - 9;
                  const wy = gora + 18 + Math.floor(i / b.o) * pietro;
                  return `M${wx} ${wy}h18v22h-18Z`;
                }).join("")}
              />
              <path className={s.rynnaMala} d={`M${b.x - 8} ${gora}H${b.x + b.w + 8}`} />
              {b.rury.map((r) => (
                <g key={r}>
                  <path className={s.ruraMala} d={`M${r} ${gora}V${ZIEMIA}`} />
                  <path className={s.wodaMala} pathLength={1} d={`M${r} ${gora}V${ZIEMIA}`} />
                </g>
              ))}
            </g>
          );
        })}
      </svg>
    </Raz>
  );
}
