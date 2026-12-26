import type { ReactNode } from "react";
import styl from "./style.module.css";

// Rysunek pokoju po sprzątaniu. Ten sam zestaw mebli w dwóch układach: szeroki i na telefon.
// Meble mają własne współrzędne, a linie zachowują grubość przy każdej skali.
const L = "#004d20";
const ZIELONY = "#00872f";
const MIETA = "#bfe3cb";
const JASNA = "#e6f3ea";

const Okno = () => (
  <>
    <path d="M-34 -14H264" strokeWidth="3" />
    <rect width="230" height="190" fill="#fff" />
    <rect x="12" y="12" width="97" height="166" fill={JASNA} />
    <rect x="121" y="12" width="97" height="166" fill={JASNA} />
    <path d="M12 128l38 -30 30 22 29 -26V178H12ZM121 118l34 -22 30 26 33 -20V178H121Z" fill={MIETA} stroke="none" />
    <path d="M12 128l38 -30 30 22 29 -26M121 118l34 -22 30 26 33 -20M115 86v18" />
    <path d="M-28 -14H22C22 70 6 130 -8 214H-28ZM258 -14H208C208 70 224 130 238 214H258Z" fill="#fff" />
    <path d="M-14 -14C-12 70 -16 140 -20 214M4 -14C2 66 -8 140 -14 214M244 -14C242 70 246 140 250 214M226 -14C228 66 238 140 244 214" />
    <rect x="-8" y="190" width="246" height="11" fill="#fff" />
  </>
);

const Grzejnik = () => (
  <>
    <rect width="180" height="70" rx="4" fill="#fff" />
    <path d={Array.from({ length: 11 }, (_, i) => `M${15 + i * 15} 8V62`).join("")} />
    <path d="M14 70V84M166 70V84" />
  </>
);

const Lampa = ({ kabel }: { kabel: number }) => (
  <>
    <path d={`M0 0V${-kabel}`} />
    <path d={`M-20 ${-kabel + 7}C-18 ${-kabel - 5} 18 ${-kabel - 5} 20 ${-kabel + 7}Z`} fill={L} />
    <path d="M-24 62a24 16 0 0 0 48 0Z" fill="#fff" />
    <path d="M-64 62C-60 18 -34 0 -10 -2V-12H10V-2C34 0 60 18 64 62Z" fill={L} />
  </>
);

const Krzeslo = () => (
  <>
    <path d="M6 0L14 104V186M66 106L74 186M16 142H68" strokeWidth="5" strokeLinecap="round" />
    <path d="M7 14L11 62L22 60L18 12Z" fill={ZIELONY} />
    <rect x="10" y="98" width="62" height="11" rx="4" fill={ZIELONY} />
  </>
);

const Stol = () => (
  <>
    <path d="M58 44V108M232 44V108" strokeWidth="4" />
    <path d="M40 0H250L290 34H0Z" fill="#fff" />
    <path d="M0 34H290V46H0Z" fill="#fff" />
    <path d="M14 46V158M276 46V158" strokeWidth="6" strokeLinecap="round" />
    <path d="M108 -2H176C174 14 162 20 142 20S110 14 108 -2Z" fill={MIETA} />
    <path d="M196 -8h24v24a4 4 0 0 1 -4 4h-16a4 4 0 0 1 -4 -4ZM220 -3c12 -2 12 14 0 13" fill="#fff" />
  </>
);

const Szafka = () => (
  <>
    <path d="M14 112V130M198 112V130" strokeWidth="5" strokeLinecap="round" />
    <path d="M-6 0H218V-9H-6Z" fill="#fff" />
    <rect width="212" height="114" fill={ZIELONY} />
    <rect x="10" y="11" width="90" height="92" rx="2" fill="#fff" />
    <rect x="112" y="11" width="90" height="40" rx="2" fill="#fff" />
    <rect x="112" y="63" width="90" height="40" rx="2" fill="#fff" />
    <path d="M88 48V66M147 31H167M147 83H167" strokeWidth="3" strokeLinecap="round" />
    {/* wazon z gałązką i książki */}
    <path d="M40 -10C26 -20 30 -36 37 -42V-50H51V-42C58 -36 62 -20 48 -10Z" fill={L} />
    <path d="M44 -50C42 -72 48 -88 58 -100M45 -68C34 -72 28 -80 28 -90C38 -88 44 -80 45 -68ZM49 -80C60 -80 68 -86 72 -96C60 -98 52 -92 49 -80Z" fill={MIETA} />
    <path d="M136 -9V-46H148V-9ZM148 -9V-54H162V-9ZM162 -9L172 -48L184 -45L174 -9Z" fill="#fff" />
    <path d="M148 -9V-54H162V-9Z" fill={MIETA} />
  </>
);

const Obraz = () => (
  <>
    <rect width="104" height="84" fill="#fff" />
    <rect x="10" y="10" width="84" height="64" fill={JASNA} />
    <path d="M10 60L38 34L56 52L72 38L94 58V74H10Z" fill={ZIELONY} stroke="none" />
    <circle cx="70" cy="24" r="6" fill="#fff" />
  </>
);

const Kratka = () => (
  <>
    <rect width="78" height="46" rx="3" fill="#fff" />
    <path d="M10 12H68M10 23H68M10 34H68" strokeWidth="3" strokeLinecap="round" />
  </>
);

const G = ({ x, y, s = 1, children }: { x: number; y: number; s?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
);

// Ściany, sufit i deski schodzące się w jednym punkcie. Prostokąt x1..x2, y1..y2 to ściana na wprost.
function Bryla({ w, h, x1, x2, y1, y2, px, py, deska, id }: Record<"w" | "h" | "x1" | "x2" | "y1" | "y2" | "px" | "py" | "deska", number> & { id: string }) {
  const doBoku = (y: number, x: number, bok: number) => py + ((y - py) * (bok - px)) / (x - px);
  const podloga = `${x1},${y2} ${x2},${y2} ${w},${doBoku(y2, x2, w)} ${w},${h} 0,${h} 0,${doBoku(y2, x1, 0)}`;
  const t = (h - py) / (y2 - py);
  const deski: string[] = [];
  for (let x = px - deska * 14.5; x < px + deska * 15; x += deska) deski.push(`M${x} ${y2}L${px + (x - px) * t} ${h}`);
  return (
    <>
      <rect width={w} height={h} fill={JASNA} stroke="none" />
      <polygon points={`0,0 ${w},0 ${x2},${y1} ${x1},${y1}`} fill="#fff" stroke="none" />
      <rect x={x1} y={y1} width={x2 - x1} height={y2 - y1} fill="#f6fbf7" />
      <clipPath id={id}>
        <polygon points={podloga} />
      </clipPath>
      <polygon points={podloga} fill="#d5eadc" />
      <path d={deski.join("")} clipPath={`url(#${id})`} strokeOpacity="0.28" strokeWidth="1.2" />
      <path d={`M${x1} ${y2 - 12}H${x2}M${x1} ${y1}L0 ${doBoku(y1, x1, 0)}M${x2} ${y1}L${w} ${doBoku(y1, x2, w)}`} />
    </>
  );
}

export function Pokoj() {
  const wspolne = { fill: "none", stroke: L, strokeWidth: 1.8, strokeLinejoin: "round" as const, "aria-hidden": true };
  return (
    <>
      <svg viewBox="0 0 1400 600" className={`${styl.rysunek} max-sm:hidden`} {...wspolne}>
        <Bryla id="podloga-szeroka" w={1400} h={600} x1={190} x2={1250} y1={56} y2={420} px={700} py={240} deska={78} />
        {/* drzwi w bocznej ścianie */}
        <path d="M150 434V137L50 119V469.5Z" fill="#fff" />
        <path d="M136 421V148L64 136V446ZM136 280L64 283" />
        <path d="M74 296h12" strokeWidth="4" strokeLinecap="round" />
        <G x={290} y={112}><Okno /></G>
        <G x={315} y={328}><Grzejnik /></G>
        <G x={884} y={76}><Kratka /></G>
        <G x={1024} y={150}><Obraz /></G>
        <G x={972} y={300}><Szafka /></G>
        <path d="M562 474H908L990 582H480Z" fill={MIETA} />
        <path d="M576 484H894L962 572H508Z" strokeOpacity="0.5" />
        <G x={500} y={356}><Krzeslo /></G>
        <G x={960} y={356}><g transform="scale(-1 1)"><Krzeslo /></g></G>
        <G x={585} y={396}><Stol /></G>
        <G x={730} y={186}><Lampa kabel={160} /></G>
      </svg>
      <svg viewBox="0 0 360 440" className={`${styl.rysunek} sm:hidden`} {...wspolne}>
        <Bryla id="podloga-waska" w={360} h={440} x1={26} x2={334} y1={36} y2={312} px={180} py={180} deska={34} />
        <G x={54} y={112} s={0.46}><Okno /></G>
        <G x={66} y={262} s={0.46}><Grzejnik /></G>
        <G x={270} y={56} s={0.6}><Kratka /></G>
        <G x={258} y={138} s={0.58}><Obraz /></G>
        <G x={222} y={246} s={0.49}><Szafka /></G>
        <path d="M106 366H284L322 424H68Z" fill={MIETA} />
        <G x={76} y={296} s={0.6}><Krzeslo /></G>
        <G x={118} y={318} s={0.6}><Stol /></G>
        <G x={210} y={108} s={0.5}><Lampa kabel={160} /></G>
      </svg>
    </>
  );
}
