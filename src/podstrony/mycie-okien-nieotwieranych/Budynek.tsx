import type { ReactNode } from "react";
import niebo from "./niebo.webp";
import { okna, type Kadr } from "./okna";
import s from "./style.module.css";

// Budynek w skali: 1 m = 50 jednostek, ludzie mają 1,75 m.
export const SZER = 1300;
export const WYS = 740;
const M = 50;
const ZIEMIA = 670;
const x = (m: number) => m * M;
const y = (m: number) => ZIEMIA - m * M;

type Szyba = [x: number, y: number, w: number, h: number];

const zakres = (ile: number) => Array.from({ length: ile }, (_, i) => i);

const SZYBY: Record<string, Szyba[]> = {
  // Duże stałe szyby i małe skrzydło obok, na każdym piętrze tak samo.
  klatka: zakres(3).flatMap((p): Szyba[] => {
    const d = 2.9 + p * 2.85;
    return [
      [2.5, d, 2, 1.25],
      [2.5, d + 1.35, 1.35, 0.55],
      [3.95, d + 1.35, 0.55, 0.55],
      [2.5, d + 2, 2, 0.55],
    ];
  }),
  witryna: [
    [6.4, 0.35, 2.15, 2.55],
    [8.65, 0.35, 2.15, 2.55],
  ],
  fasada: zakres(4).flatMap((k) => zakres(4).map((r): Szyba => [11.7 + k * 1.25, 2.9 + r * 1.65, 1.17, 1.57])),
  wejscie: [
    [17.8, 3.2, 1.15, 1.1],
    [19.03, 3.2, 0.57, 1.1],
  ],
};

// Świetlik ma skośne szyby, więc jego kształt jest ścieżką.
const SWIETLIK = `M${x(20.9)} ${y(5.3)}L${x(21.5)} ${y(6.1)}H${x(23.5)}L${x(24.1)} ${y(5.3)}Z`;

const ksztalt = (id: string) =>
  id === "swietlik"
    ? SWIETLIK
    : SZYBY[id].map(([a, b, w, h]) => `M${x(a)} ${y(b)}h${w * M}v${-h * M}h${-w * M}Z`).join("");

function Czlowiek({ m, odwroc = false }: { m: number; odwroc?: boolean }) {
  return (
    <g transform={`translate(${x(m)} ${ZIEMIA}) scale(${odwroc ? -1 : 1} 1)`} fill="#0d100e">
      <circle cx="1" cy="-80" r="7.4" />
      <path d="M-9-66Q0-72 9-66L12-38Q12-34 9-34L8-52V-30L9-2Q9 0 6 0H2L0-28L-3 0H-8Q-9 0-9-2L-8-30V-52L-10-34Q-13-34-13-38Z" />
    </g>
  );
}

function Zwykle({ a, b }: { a: number; b: number }) {
  return (
    <g>
      <rect x={x(a)} y={y(b + 1.5)} width={1.5 * M} height={1.5 * M} fill="#e4e9e5" />
      <path d={`M${x(a + 0.75)} ${y(b)}V${y(b + 1.5)}M${x(a + 0.86)} ${y(b + 0.65)}v-9`} />
      <path d={`M${x(a - 0.12)} ${y(b)}H${x(a + 1.62)}`} strokeWidth="4" />
    </g>
  );
}

function rogi({ x: a, y: b, w, h }: Kadr) {
  const [l, p, d, g] = [x(a), x(a + w), y(b), y(b + h)];
  const r = Math.min(26, (h * M) / 3);
  return `M${l} ${g + r}V${g}H${l + r}M${p - r} ${g}H${p}V${g + r}M${p} ${d - r}V${d}H${p - r}M${l + r} ${d}H${l}V${d - r}`;
}

export function Budynek({ wybrane, wybierz }: { wybrane: string; wybierz: (id: string) => void }) {
  const okno = (id: string, dodatki?: ReactNode) => (
    <g className={s.wybor} data-wybrane={wybrane === id || undefined} onClick={() => wybierz(id)}>
      <path d={ksztalt(id)} fill="#c9d3cc" />
      <g className={s.czystaSzyba} clipPath={`url(#okno-${id})`}>
        <image href={niebo.src} x="-60" y="20" width="1420" height="800" preserveAspectRatio="xMidYMid slice" />
      </g>
      <path d={ksztalt(id)} className={s.rama} />
      {dodatki}
    </g>
  );

  return (
    <svg viewBox={`0 0 ${SZER} ${WYS}`} className={s.budynek} aria-hidden="true">
      <defs>
        {okna.map((o) => (
          <clipPath key={o.id} id={`okno-${o.id}`}>
            <path d={ksztalt(o.id)} />
          </clipPath>
        ))}
      </defs>
      <g stroke="#0d100e" strokeWidth="2" fill="#fff" strokeLinejoin="round">
        {/* główne skrzydło */}
        <rect x={x(5.5)} y={y(10)} width={11.7 * M} height={10 * M} />
        <rect x={x(5.35)} y={y(10.25)} width={12 * M} height={0.25 * M} />
        {/* klatka schodowa */}
        <rect x={x(1.5)} y={y(12)} width={4 * M} height={12 * M} />
        <rect x={x(1.35)} y={y(12.25)} width={4.3 * M} height={0.25 * M} />
        <rect x={x(2.95)} y={y(2.2)} width={1.1 * M} height={2.2 * M} fill="#e4e9e5" />
        <path d={`M${x(3.85)} ${y(1.05)}v-12`} strokeWidth="3" />
        {/* hala w przekroju */}
        <rect x={x(17.2)} y={y(5.05)} width={8 * M} height={5.05 * M} />
        <rect x={x(20.4)} y={y(4.75)} width={4.5 * M} height={4.75 * M} fill="#d5eadc" stroke="none" />
        <path
          d={`M${x(20.4)} ${y(0)}V${y(4.75)}H${x(20.9)}V${y(5.3)}M${x(24.1)} ${y(5.3)}V${y(4.75)}H${x(24.9)}V${y(0)}`}
          fill="none"
        />
        <rect x={x(20.95)} y={y(5.25)} width={3.1 * M} height={0.55 * M} fill="#d5eadc" stroke="none" />
        <path d={`M${x(17.05)} ${y(5.3)}H${x(20.9)}V${y(5.05)}H${x(17.05)}ZM${x(24.1)} ${y(5.3)}H${x(25.35)}V${y(5.05)}H${x(24.1)}Z`} />
        {/* wejście z daszkiem */}
        <rect x={x(18.1)} y={y(2.2)} width={1.2 * M} height={2.2 * M} fill="#e4e9e5" />
        <path d={`M${x(18.7)} ${y(0)}V${y(2.2)}M${x(18.6)} ${y(1.05)}v-12M${x(18.8)} ${y(1.05)}v-12`} />
        <rect x={x(17.5)} y={y(2.75)} width={2.4 * M} height={0.22 * M} fill="#0d100e" />
        {/* zwykłe okna z klamkami */}
        {[4.4, 7.4].flatMap((b) => [6.5, 9.1].map((a) => <Zwykle key={`${a}-${b}`} a={a} b={b} />))}
        {/* szyld nad witryną */}
        <rect x={x(6.4)} y={y(3.55)} width={4.4 * M} height={0.5 * M} fill="#004d20" stroke="none" />
      </g>

      {okno("klatka")}
      {okno("witryna")}
      {okno("fasada")}
      {okno("swietlik", <path d={`M${x(22.17)} ${y(6.1)}V${y(5.3)}M${x(22.83)} ${y(6.1)}V${y(5.3)}`} className={s.rama} />)}
      {okno("wejscie")}

      {/* krzewy pod fasadą */}
      <path
        d={`M${x(13.9)} ${ZIEMIA}q-10-26 14-32q4-22 28-16q14-20 34-4q22-12 32 8q24 0 20 24q8 10 2 20Z`}
        fill="#00872f"
        stroke="#0d100e"
        strokeWidth="2"
      />
      <path d={`M0 ${ZIEMIA}H${SZER}`} stroke="#0d100e" strokeWidth="3" />

      <Czlowiek m={0.95} />
      <Czlowiek m={11.25} odwroc />
      <Czlowiek m={19.85} odwroc />
      <Czlowiek m={22.4} />

      {okna.map((o) => (
        <g key={o.id} className={s.kadry} data-wybrane={wybrane === o.id || undefined}>
          {o.kadry.map((k) => (
            <g key={k.x + k.y} fill="none" strokeLinecap="square">
              <path d={rogi(k)} stroke="#fff" strokeWidth="9" />
              <path d={rogi(k)} stroke="#004d20" strokeWidth="4.5" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

// Położenie podpisu kadru w procentach rysunku.
export const miejsceKadru = (k: Kadr) => ({
  left: `${(x(k.x) / SZER) * 100}%`,
  top: `${(y(k.napis === "pod" ? k.y : k.y + k.h) / WYS) * 100}%`,
});
