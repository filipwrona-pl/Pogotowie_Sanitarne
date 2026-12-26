import s from "./style.module.css";

// Sople: [x, szerokość, długość] w układzie danego rysunku.
type Sopel = readonly [number, number, number];
const sople = (lista: readonly Sopel[], y: number) =>
  lista.map(([x, w, d]) => `M${x} ${y}C${x + w * 0.12} ${y + d * 0.5} ${x + w * 0.4} ${y + d * 0.8} ${x + w * 0.5} ${y + d}C${x + w * 0.6} ${y + d * 0.8} ${x + w * 0.88} ${y + d * 0.5} ${x + w} ${y}Z`).join("");

const SOPLE_DUZE: readonly Sopel[] = [[530, 9, 34], [541, 12, 78], [555, 8, 30], [565, 12, 60], [579, 8, 26]];
const SOPLE_MALE: readonly Sopel[] = [[322, 5, 12], [329, 6, 27], [337, 5, 11], [344, 6, 20], [351, 4, 9]];

function Okno({ x, y }: { x: number; y: number }) {
  return <path d={`M${x} ${y}h64v92h-64ZM${x + 32} ${y}v92M${x} ${y + 34}h64M${x - 7} ${y + 100}h78`} />;
}

// Przekrój przez dach płaski z attyką i dom ze spadzistym dachem. Śnieg z prawej połaci raz się zsuwa
// i ląduje przy ścianie. Osobny, niższy rysunek na telefon i tablet.
export function DachHero() {
  return (
    <div aria-hidden="true" className={s.dach}>
      <svg viewBox="-952 0 1904 1000" className={s.dachDuzy} fill="none">
        <g className={s.kreska}>
          <path d="M-690 1000V106H-674V150H180M-674 162H180" />
          <path d="M180 1000V150L335 52L590 213V222H525M525 172V1000" />
          <path d="M192 156L335 66L525 186" />
          <path d="M240 112V22H276V89M234 22H282" />
          <Okno x={236} y={270} />
          <Okno x={394} y={270} />
          <Okno x={236} y={476} />
          <Okno x={394} y={476} />
        </g>
        <g className={s.snieg}>
          <path d="M-694 106C-696 92 -688 87 -681 88C-673 87 -668 94 -670 106Z" />
          <path d="M-674 149V120C-644 98 -560 92 -478 95C-380 99 -300 86 -190 92C-90 97 -20 100 60 90C110 83 140 70 178 64C200 60 222 66 238 74V112L180 149Z" />
          <path d="M276 88V60C294 42 314 24 334 23C352 23 370 36 386 47C393 53 390 60 396 66C392 74 402 80 402 94L335 52Z" />
          <path d="M236 22C234 10 246 7 258 7C272 6 282 11 280 22Z" />
          <path d={sople(SOPLE_DUZE, 222)} />
        </g>
        <g transform="translate(335 52) rotate(32.27)">
          <path className={`${s.snieg} ${s.plat1}`} d="M242 0C248 -12 240 -26 246 -37C262 -37 276 -36 288 -35C312 -32 324 -14 318 6C312 14 304 8 302 0Z" />
          <path className={`${s.snieg} ${s.plat2}`} d="M158 0C164 -14 156 -24 162 -36C190 -38 222 -38 250 -37C258 -26 248 -12 254 0Z" />
          <path className={`${s.snieg} ${s.plat3}`} d="M80 0C80 -14 70 -18 74 -26C76 -30 88 -32 98 -32C120 -34 146 -36 166 -36C174 -24 164 -12 170 0Z" />
        </g>
      </svg>
      <svg viewBox="0 0 366 140" className={s.dachMaly} fill="none">
        <g className={s.kreska}>
          <path d="M8 98V76H-4M8 98H152L250 36L356 103V108H318" />
          <path d="M8 106H144M158 103L250 45L342 103" />
          <path d="M184 78V22H204V65M180 22H208" />
        </g>
        <g className={s.snieg}>
          <path d="M-4 76V67C2 64 12 66 11 76Z" />
          <path d="M8 97.500V80C30 68 60 72 92 68C120 65 138 56 160 53C172 51 178 54 184 58V77.500L152 97.500Z" />
          <path d="M204 65V48C216 36 236 20 250 20C262 21 274 29 282 35C286 39 284 43 288 47C286 52 291 55 290 61L250 36Z" />
          <path d="M181 22C180 14 188 13 194 13C202 12 208 15 207 22Z" />
          <path d={sople(SOPLE_MALE, 108)} />
        </g>
        <g transform="translate(250 36) rotate(32.27)">
          <path className={`${s.snieg} ${s.platMaly}`} d="M44 0C41 -10 44 -17 54 -19C78 -22 100 -22 116 -19C130 -16 134 -6 130 4C127 8 125 4 125 0Z" />
        </g>
      </svg>
      <svg viewBox="0 0 260 96" className={s.zaspa}>
        <path d="M0 96C18 90 26 70 48 62C66 55 72 34 98 26C122 18 138 30 158 34C180 38 186 58 208 66C228 73 240 88 260 96Z" />
      </svg>
    </div>
  );
}
