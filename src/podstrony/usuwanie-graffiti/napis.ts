// Geometria napisu „tu byłem”: kreski jako punkty, wygładzone krzywą, do tego zacieki i drobiny farby.
export type Punkt = [number, number];

const n = (v: number) => String(Math.round(v * 10) / 10);

// Stałe ziarno, żeby rysunek był przy każdym wczytaniu taki sam.
export function losowe(ziarno: number) {
  let s = ziarno;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Punkty kontrolne odcinka i → i+1 (Catmull-Rom zamieniony na krzywą Béziera).
function kontrolne(p: Punkt[], i: number): [Punkt, Punkt, Punkt, Punkt] {
  const a = p[Math.max(0, i - 1)];
  const b = p[i];
  const c = p[i + 1];
  const d = p[Math.min(p.length - 1, i + 2)];
  return [b, [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], [c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6], c];
}

export function krzywa(p: Punkt[]) {
  let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [, k1, k2, c] = kontrolne(p, i);
    d += `C${n(k1[0])} ${n(k1[1])} ${n(k2[0])} ${n(k2[1])} ${n(c[0])} ${n(c[1])}`;
  }
  return d;
}

function probki(p: Punkt[], co: number) {
  const w: Punkt[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const [b, k1, k2, c] = kontrolne(p, i);
    const ile = Math.max(1, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / co));
    for (let j = 0; j < ile; j++) {
      const t = j / ile;
      const u = 1 - t;
      w.push([0, 1].map((o) => u ** 3 * b[o] + 3 * u * u * t * k1[o] + 3 * u * t * t * k2[o] + t ** 3 * c[o]) as Punkt);
    }
  }
  return w;
}

const TU: Punkt[][] = [
  [[92, 86], [74, 210], [70, 330], [98, 398], [160, 372]],
  [[4, 214], [80, 196], [176, 180]],
  [[222, 212], [206, 318], [238, 396], [300, 382], [340, 300], [358, 208]],
  [[358, 208], [342, 326], [356, 392], [418, 376]],
];
const BYLEM: Punkt[][] = [
  [[560, 48], [540, 220], [526, 392]],
  [[532, 300], [588, 216], [668, 232], [682, 322], [622, 400], [528, 386]],
  [[738, 212], [734, 300], [782, 344], [846, 300], [878, 210]],
  [[878, 210], [852, 340], [812, 476], [734, 520], [676, 470]],
  [[992, 44], [964, 210], [950, 340], [978, 398], [1034, 376]],
  [[908, 268], [984, 226], [1062, 178]],
  [[1078, 312], [1166, 292], [1194, 238], [1142, 204], [1084, 262], [1078, 346], [1126, 398], [1214, 366]],
  [[1276, 210], [1264, 306], [1250, 396]],
  [[1264, 306], [1316, 214], [1364, 226], [1360, 312], [1346, 394]],
  [[1360, 312], [1412, 214], [1464, 228], [1456, 320], [1470, 390], [1536, 366]],
  [[930, 500], [1160, 474], [1380, 462], [1530, 470]],
];
// Zacieki: skąd, dokąd i jak grube.
const ZACIEKI_TU: [number, number, number, number][] = [
  [92, 396, 498, 11],
  [262, 396, 456, 8],
  [280, 394, 548, 12],
];
const ZACIEKI_BYLEM: [number, number, number, number][] = [
  [528, 390, 470, 9],
  [606, 400, 566, 13],
  [742, 516, 596, 10],
  [982, 398, 452, 8],
  [1128, 398, 446, 8],
  [1190, 474, 580, 12],
  [1420, 464, 536, 9],
  [1346, 392, 440, 8],
];

function drobiny(kreski: Punkt[][], ziarno: number, ile: number) {
  const los = losowe(ziarno);
  const p = kreski.flatMap((k) => probki(k, 14));
  const male: string[] = [];
  const duze: string[] = [];
  for (let i = 0; i < ile; i++) {
    const [x, y] = p[Math.floor(los() * p.length)];
    const kat = los() * Math.PI * 2;
    const r = 20 + los() ** 2.2 * 62;
    (los() < 0.8 ? male : duze).push(`M${Math.round(x + Math.cos(kat) * r)} ${Math.round(y + Math.sin(kat) * r)}h0`);
  }
  return { male: male.join(""), duze: duze.join("") };
}

const slowo = (kreski: Punkt[][], zacieki: typeof ZACIEKI_TU, ziarno: number, ile: number) => ({
  kreski: kreski.map(krzywa).join(""),
  zacieki: zacieki.map(([x, a, b, w]) => ({ d: `M${x} ${a}V${b}`, w })),
  krople: zacieki.map(([x, , b]) => `M${x} ${b - 3}v4`).join(""),
  ...drobiny(kreski, ziarno, ile),
});

export const tu = slowo(TU, ZACIEKI_TU, 71, 150);
export const bylem = slowo(BYLEM, ZACIEKI_BYLEM, 409, 420);
