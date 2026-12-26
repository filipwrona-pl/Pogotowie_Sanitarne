import type { CSSProperties, ReactNode } from "react";
import s from "./style.module.css";

// Rzeczy rysowane cienką linią. Każda stoi na linii y = 0 i zajmuje prostokąt od (0, -h) do (w, 0).
// Rączki, anteny i węzły worków wystają ponad h, żeby kolejna rzecz w stosie leżała na równej powierzchni.
// Wypełnienie w kolorze tła dziedziczy z grupy nadrzędnej, dzięki temu przedmioty zasłaniają się nawzajem.
type Wymiar = { w: number; h: number };

const ciag = (n: number) => Array.from({ length: n }, (_, i) => i);

function Pudlo({ w, h }: Wymiar) {
  return (
    <>
      <path d={`M0 ${-h}l12 -9h${w}v${h}l-12 9z`} />
      <path d={`M0 0V${-h}H${w}V0ZM${w} ${-h}l12 -9`} />
      <path d={`M${w * 0.44} ${-h}v${h * 0.3}h${w * 0.12}v${-h * 0.3}M${w * 0.44} ${-h}l12 -9M${w * 0.56} ${-h}l12 -9`} fill="none" />
      <path d={`M${w * 0.12} ${-h * 0.2}h${w * 0.2}M${w * 0.12} ${-h * 0.32}h${w * 0.13}`} fill="none" />
    </>
  );
}

function PudloOtwarte({ w, h }: Wymiar) {
  const k = h * 0.72;
  return (
    <>
      <path d={`M${w * 0.16} ${-k}V${-h}h${w * 0.24}V${-k}M${w * 0.4} ${-k}V${-h * 0.92}h${w * 0.14}V${-k}M${w * 0.56} ${-k}l${w * 0.05} ${-h * 0.24}h${w * 0.2}l${w * 0.03} ${h * 0.24}`} />
      <path d={`M0 0V${-k}H${w}V0Z`} />
      <path d={`M0 ${-k}l${-w * 0.1} ${h * 0.16}h${w * 0.42}l${w * 0.08} ${-h * 0.16}zM${w} ${-k}l${w * 0.1} ${h * 0.16}h${-w * 0.42}l${-w * 0.08} ${-h * 0.16}z`} />
    </>
  );
}

function Gazety({ w, h }: Wymiar) {
  const n = Math.max(3, Math.round(h / 7));
  const g = h / n;
  return (
    <>
      {ciag(n).map((i) => {
        const dx = [0, 4, -3, 2, 5, -2, 1][i % 7];
        return <rect key={i} x={dx} y={-(i + 1) * g} width={w - 3} height={g} rx={g / 2.4} />;
      })}
      <path d={`M${w * 0.3} 0V${-h}M${w * 0.36} 0V${-h}l7 -7m-7 7l-8 -6`} fill="none" />
    </>
  );
}

function Ksiazki({ w, h }: Wymiar) {
  const wys = [0.22, 0.16, 0.26, 0.15, 0.21];
  return (
    <>
      {wys.map((u, i) => {
        const y = wys.slice(0, i).reduce((a, b) => a + b, 0) * h;
        const x = [0, 0.08, 0.03, 0.14, 0.06][i] * w;
        const sz = [1, 0.86, 0.94, 0.72, 0.84][i] * w;
        return (
          <g key={i}>
            <rect x={x} y={-y - u * h} width={sz} height={u * h} rx="2" />
            <path d={`M${x + 9} ${-y}v${-u * h}M${x + 14} ${-y}v${-u * h}M${x + sz - 12} ${-y}v${-u * h}`} fill="none" />
          </g>
        );
      })}
    </>
  );
}

function Walizka({ w, h }: Wymiar) {
  return (
    <>
      <path d={`M${w * 0.38} ${-h}v-4q0 -6 6 -6h${w * 0.24 - 12}q6 0 6 6v4`} fill="none" />
      <rect x="0" y={-h} width={w} height={h} rx="8" />
      <path d={`M0 ${-h * 0.62}H${w}M${w * 0.2} ${-h}V0M${w * 0.8} ${-h}V0`} fill="none" />
      <path d={`M${w * 0.32} ${-h * 0.62 - 5}h12v11h-12zM${w * 0.68} ${-h * 0.62 - 5}h-12v11h12z`} />
    </>
  );
}

function Worek({ w, h: ramiona }: Wymiar) {
  const h = ramiona / 0.8;
  return (
    <>
      <path
        d={`M${w * 0.42} ${-h * 0.8}C${w * 0.1} ${-h * 0.72} ${-w * 0.06} ${-h * 0.3} ${w * 0.05} 0H${w * 0.95}C${w * 1.06} ${-h * 0.3} ${w * 0.9} ${-h * 0.72} ${w * 0.58} ${-h * 0.8}l${w * 0.12} ${-h * 0.17}l${-w * 0.15} ${h * 0.06}l${-w * 0.07} ${-h * 0.09}l${-w * 0.06} ${h * 0.09}l${-w * 0.14} ${-h * 0.05}z`}
      />
      <path
        d={`M${w * 0.42} ${-h * 0.8}h${w * 0.16}M${w * 0.44} ${-h * 0.74}Q${w * 0.26} ${-h * 0.5} ${w * 0.28} ${-h * 0.28}M${w * 0.55} ${-h * 0.74}Q${w * 0.72} ${-h * 0.56} ${w * 0.7} ${-h * 0.2}M${w * 0.5} ${-h * 0.7}Q${w * 0.52} ${-h * 0.5} ${w * 0.47} ${-h * 0.4}`}
        fill="none"
      />
    </>
  );
}

function Siatka({ w, h }: Wymiar) {
  return (
    <>
      <path d={`M${w * 0.24} ${-h * 0.62}C${w * 0.24} ${-h * 1.08} ${w * 0.76} ${-h * 1.08} ${w * 0.76} ${-h * 0.62}`} fill="none" />
      <path d={`M${w * 0.08} ${-h * 0.62}L0 0H${w}L${w * 0.92} ${-h * 0.62}Z`} />
      <path d={`M${w * 0.05} ${-h * 0.42}H${w * 0.95}M${w * 0.03} ${-h * 0.2}H${w * 0.97}`} fill="none" />
    </>
  );
}

function Krzeslo({ w, h }: Wymiar) {
  const siad = h * 0.48;
  return (
    <>
      <path d={`M${w * 0.1} ${-h}h${w * 0.11}L${w * 0.24} ${-siad}L${w * 0.12} 0H${w * 0.04}L${w * 0.13} ${-siad}Z`} />
      <path d={`M${w * 0.79} ${-siad}h${w * 0.1}L${w * 0.96} 0h${-w * 0.08}Z`} />
      <path d={`M${w * 0.17} ${-h * 0.93}H${w * 0.8}V${-h * 0.76}H${w * 0.19}ZM${w * 0.72} ${-h}h${w * 0.11}L${w * 0.86} ${-siad}H${w * 0.76}Z`} />
      <path d={`M${w * 0.34} ${-h * 0.76}V${-siad}M${w * 0.48} ${-h * 0.76}V${-siad}M${w * 0.62} ${-h * 0.76}V${-siad}M${w * 0.1} ${-h * 0.2}H${w * 0.91}`} fill="none" />
      <rect x={w * 0.06} y={-siad - 5} width={w * 0.88} height="11" rx="4" />
    </>
  );
}

function Lampa({ w, h }: Wymiar) {
  const c = w / 2;
  return (
    <>
      <path d={`M${c - 2} 0V${-h + 40}h4V0Z`} />
      <path d={`M${c - w * 0.32} 0q0 -9 ${w * 0.32} -9t${w * 0.32} 9z`} />
      <path d={`M${w * 0.24} ${-h}H${w * 0.76}L${w} ${-h + w * 0.62}H0Z`} />
      <path d={`M${w * 0.4} ${-h}L${w * 0.3} ${-h + w * 0.62}M${w * 0.6} ${-h}L${w * 0.7} ${-h + w * 0.62}M${w * 0.84} ${-h + w * 0.62}v18`} fill="none" />
    </>
  );
}

function Telewizor({ w, h: obudowa }: Wymiar) {
  const h = obudowa / 0.8;
  return (
    <>
      <path d={`M${w * 0.46} ${-h * 0.78}L${w * 0.24} ${-h}M${w * 0.52} ${-h * 0.78}L${w * 0.78} ${-h}`} fill="none" />
      <path d={`M${w * 0.12} 0l4 -8h10l-4 8zM${w * 0.88} 0l-4 -8h-10l4 8z`} />
      <rect x="0" y={-h * 0.8} width={w} height={h * 0.8 - 7} rx="7" />
      <rect x={w * 0.07} y={-h * 0.72} width={w * 0.62} height={h * 0.72 - 16} rx="12" />
      <circle cx={w * 0.84} cy={-h * 0.6} r={w * 0.05} />
      <circle cx={w * 0.84} cy={-h * 0.44} r={w * 0.05} />
      <path d={`M${w * 0.77} ${-h * 0.28}h${w * 0.15}M${w * 0.77} ${-h * 0.22}h${w * 0.15}`} fill="none" />
    </>
  );
}

function Komoda({ w, h }: Wymiar) {
  const n = Math.max(2, Math.round(h / 58));
  const g = (h - 14) / n;
  return (
    <>
      <path d={`M6 0v-12h10v12zM${w - 16} 0v-12h10v12z`} />
      <rect x="0" y={-h} width={w} height={h - 8} rx="3" />
      {ciag(n).map((i) => (
        <g key={i}>
          <rect x="8" y={-h + 7 + i * g} width={w - 16} height={g - 7} rx="2" />
          <path d={`M${w * 0.4} ${-h + 4 + (i + 0.5) * g}h${w * 0.2}`} fill="none" />
        </g>
      ))}
    </>
  );
}

function Dywan({ w, h }: Wymiar) {
  const r = w / 2;
  return (
    <>
      <path d={`M0 0V${-h + r * 0.4}H${w}V0Z`} />
      <ellipse cx={r} cy={-h + r * 0.4} rx={r} ry={r * 0.4} />
      <path d={`M${r * 0.35} ${-h + r * 0.42}a${r * 0.65} ${r * 0.24} 0 1 1 ${r * 0.9} ${r * 0.12}a${r * 0.4} ${r * 0.14} 0 1 1 ${-r * 0.4} ${-r * 0.22}`} fill="none" />
      <path d={`M0 ${-h * 0.66}Q${r} ${-h * 0.66 + 12} ${w} ${-h * 0.66}M0 ${-h * 0.66 + 7}Q${r} ${-h * 0.66 + 19} ${w} ${-h * 0.66 + 7}M0 ${-h * 0.24}Q${r} ${-h * 0.24 + 12} ${w} ${-h * 0.24}`} fill="none" />
    </>
  );
}

function Garnki({ w, h }: Wymiar) {
  return (
    <>
      <path d={`M${w * 0.1} ${-h * 0.52}V-5q0 5 6 5H${w * 0.9 - 6}q6 0 6 -5V${-h * 0.52}Z`} />
      <path d={`M${w * 0.1} ${-h * 0.4}H0v${h * 0.12}h${w * 0.1}M${w * 0.9} ${-h * 0.4}H${w}v${h * 0.12}h${-w * 0.1}`} fill="none" />
      <path d={`M${w * 0.2} ${-h * 0.86}V${-h * 0.52}H${w * 0.8}V${-h * 0.86}Z`} />
      <path d={`M${w * 0.16} ${-h * 0.86}Q${w * 0.5} ${-h * 1.02} ${w * 0.84} ${-h * 0.86}Z`} />
      <circle cx={w * 0.5} cy={-h * 0.96} r="4" />
    </>
  );
}

function Rower({ w, h }: Wymiar) {
  const r = h * 0.33;
  const [lx, px] = [r, w - r];
  const szprychy = (cx: number) =>
    ciag(6)
      .map((i) => {
        const k = (i * Math.PI) / 6;
        const [x, y] = [Math.cos(k) * r * 0.92, Math.sin(k) * r * 0.92];
        return `M${(cx - x).toFixed(1)} ${(-r - y).toFixed(1)}L${(cx + x).toFixed(1)} ${(-r + y).toFixed(1)}`;
      })
      .join("");
  const siodlo = [w * 0.37, -h * 0.84];
  const kier = [w * 0.68, -h * 0.86];
  const korba = [w * 0.46, -r];
  return (
    <g fill="none">
      {[lx, px].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={-r} r={r} />
          <circle cx={cx} cy={-r} r={r * 0.9} />
          <path d={szprychy(cx)} opacity="0.5" />
        </g>
      ))}
      <path
        className={s.grubo}
        d={`M${lx} ${-r}L${siodlo[0] + 4} ${-h * 0.7}L${korba[0]} ${korba[1]}ZM${siodlo[0] + 4} ${-h * 0.7}L${kier[0] + 3} ${-h * 0.72}L${korba[0]} ${korba[1]}M${px} ${-r}L${kier[0]} ${kier[1]}M${korba[0]} ${korba[1]}L${siodlo[0]} ${siodlo[1]}`}
      />
      <path d={`M${siodlo[0] - 16} ${siodlo[1]}q16 -9 34 0q-16 5 -34 0M${kier[0]} ${kier[1]}l-4 ${-h * 0.09}h18q12 0 8 13M${korba[0] - 9} ${korba[1] + 15}L${korba[0] + 9} ${korba[1] - 15}`} />
      <circle cx={korba[0]} cy={korba[1]} r="8" />
    </g>
  );
}

// Rzeczy, które zostają: odłożone na stół i narysowane też w sekcji o ustaleniach.
export function Ramka({ w, h }: Wymiar) {
  return (
    <>
      <rect x="0" y={-h} width={w} height={h} rx="2" />
      <rect x={w * 0.14} y={-h * 0.88} width={w * 0.72} height={h * 0.76} />
      <circle cx={w * 0.4} cy={-h * 0.6} r={w * 0.1} />
      <circle cx={w * 0.63} cy={-h * 0.52} r={w * 0.085} />
      <path d={`M${w * 0.2} ${-h * 0.12}q${w * 0.02} ${-h * 0.32} ${w * 0.2} ${-h * 0.34}t${w * 0.17} ${h * 0.34}M${w * 0.55} ${-h * 0.36}q${w * 0.22} ${-h * 0.08} ${w * 0.26} ${h * 0.24}`} fill="none" />
    </>
  );
}

export function Teczka({ w, h }: Wymiar) {
  return (
    <>
      <path d={`M${w * 0.1} ${-h * 0.8}V${-h}H${w * 0.86}V${-h * 0.7}`} />
      <path d={`M0 0V${-h * 0.86}h${w * 0.32}l${w * 0.08} ${h * 0.14}H${w}V0Z`} />
      <path d={`M${w * 0.18} ${-h * 0.42}h${w * 0.44}M${w * 0.18} ${-h * 0.28}h${w * 0.3}M${w * 0.84} ${-h * 0.72}V0`} fill="none" />
    </>
  );
}

export function Szkatulka({ w, h }: Wymiar) {
  return (
    <>
      <path d={`M0 ${-h * 0.58}Q0 ${-h} ${w * 0.16} ${-h}H${w * 0.84}Q${w} ${-h} ${w} ${-h * 0.58}Z`} />
      <rect x="0" y={-h * 0.58} width={w} height={h * 0.58} rx="2" />
      <path d={`M${w * 0.42} ${-h * 0.7}h${w * 0.16}v${h * 0.26}h${-w * 0.16}z`} />
      <path d={`M${w * 0.5} ${-h * 0.6}v${h * 0.07}M${w * 0.12} 0V${-h * 0.58}M${w * 0.88} 0V${-h * 0.58}`} fill="none" />
    </>
  );
}

function Zegar({ w }: Wymiar) {
  const r = w / 2;
  return (
    <>
      <path d={`M${r * 0.4} 0l${r * 0.3} ${-r * 0.4}h${r * 0.6}l${r * 0.3} ${r * 0.4}z`} />
      <circle cx={r} cy={-r * 1.16} r={r} />
      <circle cx={r} cy={-r * 1.16} r={r * 0.8} />
      <path d={`M${r} ${-r * 1.62}V${-r * 1.16}L${r * 1.32} ${-r}`} fill="none" />
    </>
  );
}

function Album({ w, h }: Wymiar) {
  return (
    <>
      <rect x="0" y={-h / 2} width={w} height={h / 2} rx="2" />
      <rect x={w * 0.08} y={-h} width={w * 0.88} height={h / 2} rx="2" />
      <path d={`M${w * 0.1} 0v${-h / 2}M${w * 0.18} ${-h / 2}v${-h / 2}M${w * 0.4} ${-h * 0.75}h${w * 0.34}`} fill="none" />
    </>
  );
}

export function Klucze({ w, h }: Wymiar) {
  return (
    <>
      <circle cx={w * 0.5} cy={-h * 0.86} r={h * 0.13} fill="none" />
      <g transform={`rotate(16 ${w * 0.5} ${-h * 0.78})`}>
        <path d={`M${w * 0.44} ${-h * 0.52}V${-h * 0.06}l${w * 0.06} ${h * 0.05}l${w * 0.06} ${-h * 0.05}v${-h * 0.06}h${w * 0.09}v${-h * 0.07}h${-w * 0.09}v${-h * 0.05}h${w * 0.07}v${-h * 0.07}h${-w * 0.07}V${-h * 0.52}Z`} />
        <circle cx={w * 0.5} cy={-h * 0.62} r={h * 0.14} />
        <circle cx={w * 0.5} cy={-h * 0.68} r={h * 0.035} />
      </g>
      <g transform={`rotate(-24 ${w * 0.5} ${-h * 0.78})`}>
        <path d={`M${w * 0.45} ${-h * 0.5}V${-h * 0.12}h${w * 0.1}V${-h * 0.5}ZM${w * 0.55} ${-h * 0.26}h${w * 0.12}v${h * 0.12}h${-w * 0.12}`} />
        <rect x={w * 0.34} y={-h * 0.74} width={w * 0.32} height={h * 0.24} rx={h * 0.07} />
        <circle cx={w * 0.5} cy={-h * 0.67} r={h * 0.03} />
      </g>
    </>
  );
}

// Kartka z podpisem i długopis.
export function Podpis({ w, h }: Wymiar) {
  return (
    <>
      <path d={`M${w * 0.08} 0V${-h}H${w * 0.6}L${w * 0.78} ${-h * 0.82}V0Z`} />
      <path d={`M${w * 0.6} ${-h}V${-h * 0.82}H${w * 0.78}M${w * 0.2} ${-h * 0.7}H${w * 0.62}M${w * 0.2} ${-h * 0.58}H${w * 0.66}M${w * 0.2} ${-h * 0.46}H${w * 0.5}M${w * 0.2} ${-h * 0.14}H${w * 0.6}`} fill="none" />
      <path d={`M${w * 0.22} ${-h * 0.2}q${w * 0.05} ${-h * 0.14} ${w * 0.08} ${-h * 0.04}t${w * 0.08} ${-h * 0.03}t${w * 0.09} ${h * 0.01}t${w * 0.08} ${-h * 0.03}`} fill="none" />
      <path d={`M${w * 0.55} ${-h * 0.25}l${w * 0.03} ${-h * 0.1}L${w * 0.92} ${-h * 0.72}l${w * 0.07} ${h * 0.06}L${w * 0.65} ${-h * 0.29}Z`} />
    </>
  );
}

const RYSUNKI = {
  pudlo: Pudlo,
  otwarte: PudloOtwarte,
  gazety: Gazety,
  ksiazki: Ksiazki,
  walizka: Walizka,
  worek: Worek,
  siatka: Siatka,
  krzeslo: Krzeslo,
  lampa: Lampa,
  telewizor: Telewizor,
  komoda: Komoda,
  dywan: Dywan,
  garnki: Garnki,
  rower: Rower,
  ramka: Ramka,
  teczka: Teczka,
  szkatulka: Szkatulka,
  zegar: Zegar,
  album: Album,
} satisfies Record<string, (p: Wymiar) => ReactNode>;

// [rodzaj, szerokość, wysokość, przesunięcie w poziomie, obrót: 180 to krzesło do góry nogami]
export type Rzecz = [keyof typeof RYSUNKI, number, number, number?, number?];

// Odwrócone krzesło leży siedziskiem na stosie, a oparcie zwisa przed nim.
export function Przedmiot({ r: [typ, w, h, , obrot = 0], x, y, i, className }: { r: Rzecz; x: number; y: number; i?: number; className?: string }) {
  const Rysunek = RYSUNKI[typ];
  return (
    <g className={className} style={i === undefined ? undefined : ({ "--i": i } as CSSProperties)}>
      <g transform={`translate(${x} ${y + (obrot ? h * 0.46 : 0)})${obrot ? ` rotate(${obrot} ${w / 2} ${-h / 2})` : ""}`}>
        <Rysunek w={w} h={h} />
      </g>
    </g>
  );
}

// Stos od dołu do góry. Rzeczy leżą jedna na drugiej, pierwsza stoi na wysokości y.
export type Stos = { x: number; y: number; rzeczy: Rzecz[] };

export const goraStosu = ({ y, rzeczy }: Stos) => y - rzeczy.reduce((a, r) => a + r[2], 0);

export function Stosy({ stosy, className }: { stosy: Stos[]; className?: string }) {
  return stosy.map((st, k) =>
    st.rzeczy.map((r, i) => (
      <Przedmiot
        key={`${k}-${i}`}
        r={r}
        x={st.x + (r[3] ?? 0)}
        y={goraStosu({ ...st, rzeczy: st.rzeczy.slice(0, i) })}
        i={k + (st.rzeczy.length - i)}
        className={className}
      />
    )),
  );
}
