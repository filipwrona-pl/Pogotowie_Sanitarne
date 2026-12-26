import type { ReactNode } from "react";
import { bylem, losowe, tu } from "./napis";
import s from "./style.module.css";

// Rysunki ścian i przekrojów. Napis jest jeden, w symbolach, a każda ściana nakłada na niego swoją fakturę.

const KRESKA = 34;

function Slowo({ w, mgla }: { w: typeof tu; mgla?: boolean }) {
  if (mgla) {
    return (
      <>
        <path d={w.kreski} strokeWidth={KRESKA + 40} opacity="0.07" />
        <path d={w.kreski} strokeWidth={KRESKA + 22} opacity="0.12" />
        <path d={w.kreski} strokeWidth={KRESKA + 9} opacity="0.3" />
        <path d={w.male} strokeWidth="3.4" opacity="0.7" />
        <path d={w.duze} strokeWidth="6.5" opacity="0.8" />
      </>
    );
  }
  return (
    <>
      <path d={w.kreski} strokeWidth={KRESKA} />
      {w.zacieki.map((z) => (
        <path key={z.d} d={z.d} strokeWidth={z.w} />
      ))}
      <path d={w.krople} strokeWidth="17" />
    </>
  );
}

const TU_PION = "translate(18 -44) scale(1.12)";
const BYLEM_PION = "translate(-498 446)";

export function Definicje() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <g id="graf-napis" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <Slowo w={tu} mgla />
          <Slowo w={bylem} mgla />
          <Slowo w={tu} />
          <Slowo w={bylem} />
        </g>
        <g id="graf-ostry" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <Slowo w={tu} />
          <Slowo w={bylem} />
        </g>
        <g id="graf-pion-mgla" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <g transform={TU_PION}>
            <Slowo w={tu} mgla />
          </g>
          <g transform={BYLEM_PION}>
            <Slowo w={bylem} mgla />
          </g>
        </g>
        <g id="graf-pion" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <g transform={TU_PION}>
            <Slowo w={tu} />
          </g>
          <g transform={BYLEM_PION}>
            <Slowo w={bylem} />
          </g>
        </g>
      </defs>
    </svg>
  );
}

const n = (v: number) => String(Math.round(v * 10) / 10);
const B = 500;
const NA_SCIANIE = "translate(34 24) scale(0.418)";

function kropki(ziarno: number, ile: number, w = B, h = B) {
  const los = losowe(ziarno);
  return Array.from({ length: ile }, () => `M${n(los() * w)} ${n(los() * h)}h0`).join("");
}

function Farba({ mgla = 1, rdzen = 1, className = "" }: { mgla?: number; rdzen?: number; className?: string }) {
  return (
    <g className={`${s.farba} ${className}`} transform={NA_SCIANIE}>
      {mgla > 0 && <use href="#graf-pion-mgla" opacity={mgla} />}
      <use href="#graf-pion" opacity={rdzen} />
    </g>
  );
}

function Plotno({ children }: { children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${B} ${B}`} preserveAspectRatio="xMidYMid slice" className={s.plotno} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

function Tynk() {
  return (
    <Plotno>
      <rect width={B} height={B} fill="#e9e8e1" />
      <path d={kropki(11, 420)} stroke="#d3d2c8" strokeWidth="4" strokeLinecap="round" />
      <path d={kropki(12, 260)} stroke="#f7f6f1" strokeWidth="3.4" strokeLinecap="round" />
      <Farba rdzen={0.82} />
      <path d={kropki(13, 620)} stroke="#e9e8e1" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
      <path d={kropki(14, 240)} stroke="#0d100e" strokeWidth="2" strokeLinecap="round" opacity="0.14" />
    </Plotno>
  );
}

const CEGLA_W = 100;
const CEGLA_H = 38;
const cegly = Array.from({ length: Math.ceil(B / CEGLA_H) }, (_, r) =>
  Array.from({ length: 6 }, (_, k) => ({ x: k * CEGLA_W - (r % 2 ? CEGLA_W / 2 : 0), y: r * CEGLA_H })),
).flat();
const ODCIENIE = ["#cdbfb0", "#c6b7a7", "#d3c6b8", "#c0b1a1"];
const FUGI =
  Array.from({ length: Math.ceil(B / CEGLA_H) + 1 }, (_, r) => `M0 ${r * CEGLA_H}H${B}`).join("") +
  cegly.map((c) => `M${c.x} ${c.y}v${CEGLA_H}`).join("");

function Cegla() {
  const los = losowe(5);
  return (
    <Plotno>
      <rect width={B} height={B} fill="#e4dfd6" />
      {cegly.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x + 3} y={c.y + 3} width={CEGLA_W - 6} height={CEGLA_H - 6} rx="2" fill={ODCIENIE[Math.floor(los() * 4)]} />
      ))}
      <Farba mgla={0.8} rdzen={0.86} />
      <path d={FUGI} stroke="#dbe0d5" strokeWidth="6" opacity="0.42" />
      <path d={FUGI} stroke="#0d100e" strokeWidth="1.2" opacity="0.28" transform="translate(0 3)" />
      <path d={kropki(21, 420)} stroke="#cdbfb0" strokeWidth="2.6" strokeLinecap="round" opacity="0.75" />
    </Plotno>
  );
}

function Beton() {
  const los = losowe(31);
  return (
    <Plotno>
      <rect width={B} height={B} fill="#d2d5d1" />
      <path d="M0 0H250V250H0ZM250 250H500V500H250Z" fill="#cbcfca" />
      <Farba mgla={0.9} rdzen={0.94} />
      <path d={`M250 0V${B}M0 250H${B}`} stroke="#0d100e" strokeWidth="2.5" opacity="0.34" />
      <path d={`M252 0V${B}M0 252H${B}`} stroke="#fff" strokeWidth="1.5" opacity="0.6" />
      {[60, 190, 310, 440].flatMap((x) =>
        [60, 190, 310, 440].map((y) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="7" fill="#8d938e" />
            <path d={`M${x - 6} ${y + 4}a7 7 0 0 0 12 0`} stroke="#eef0ec" strokeWidth="1.6" fill="none" />
          </g>
        )),
      )}
      {Array.from({ length: 90 }, (_, i) => (
        <circle key={i} cx={n(los() * B)} cy={n(los() * B)} r={n(0.8 + los() * 2.4)} fill="#7f8680" />
      ))}
    </Plotno>
  );
}

const KAMIENIE = [
  "M0 0H150L158 92L0 104Z", "M150 0H338L330 84L158 92Z", "M338 0H500V98L330 84Z",
  "M0 104L96 97L108 206L0 214Z", "M96 97L158 92L262 87L270 198L108 206Z", "M262 87L330 84L420 91L412 204L270 198Z", "M420 91L500 98V210L412 204Z",
  "M0 214L108 206L190 202L184 318L0 310Z", "M190 202L270 198L352 201L360 312L184 318Z", "M352 201L412 204L500 210V322L360 312Z",
  "M0 310L82 314L90 416L0 408Z", "M82 314L184 318L246 316L240 410L90 416Z", "M246 316L360 312L402 315L396 420L240 410Z", "M402 315L500 322V414L396 420Z",
  "M0 408L90 416L160 413L166 500H0Z", "M160 413L240 410L318 415L312 500H166Z", "M318 415L396 420L500 414V500H312Z",
];
const ODCIENIE_KAMIENIA = ["#dcd6c8", "#d2cbbb", "#e2ddd0", "#cac3b3", "#d8d1c1"];

function Kamien() {
  return (
    <Plotno>
      {KAMIENIE.map((d, i) => (
        <path key={d} d={d} fill={ODCIENIE_KAMIENIA[(i * 3) % 5]} />
      ))}
      <path d={kropki(41, 260)} stroke="#b9b1a0" strokeWidth="3" strokeLinecap="round" />
      <Farba mgla={0.9} rdzen={0.84} />
      {KAMIENIE.map((d, i) => (
        <path key={d} d={d} fill={i % 3 ? "#fff" : "#0d100e"} opacity={i % 3 ? (i % 2) * 0.14 : 0.08} stroke="none" />
      ))}
      <path d={KAMIENIE.join("")} fill="none" stroke="#a59d8b" strokeWidth="7" strokeLinejoin="round" />
      <path d={KAMIENIE.join("")} fill="none" stroke="#efebe1" strokeWidth="2" strokeLinejoin="round" />
      <path d={kropki(42, 420)} stroke="#dcd6c8" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
    </Plotno>
  );
}

const ZEBRA = Array.from({ length: 7 }, (_, i) => i * 76 - 8);

function Metal() {
  return (
    <Plotno>
      <rect width={B} height={B} fill="#d9dedb" />
      <Farba mgla={0.45} />
      {ZEBRA.map((x) => (
        <g key={x}>
          <rect x={x} width="12" height={B} fill="#0d100e" opacity="0.2" />
          <rect x={x + 12} width="26" height={B} fill="#0d100e" opacity="0.07" />
          <rect x={x + 38} width="10" height={B} fill="#fff" opacity="0.5" />
        </g>
      ))}
      {ZEBRA.flatMap((x) => [70, 430].map((y) => <circle key={`${x}-${y}`} cx={x + 62} cy={y} r="4.5" fill="#6f7872" stroke="#f4f6f4" strokeWidth="1.5" />))}
    </Plotno>
  );
}

function Szklo() {
  return (
    <Plotno>
      <rect width={B} height={B} fill="#c9dcd2" />
      <path d="M0 330L210 0H330L0 520Z" fill="#fff" opacity="0.34" />
      <path d="M150 500L470 0H500V60L218 500Z" fill="#fff" opacity="0.24" />
      <g transform="translate(9 10)" opacity="0.2" style={{ color: "#0d100e" }}>
        <g transform={NA_SCIANIE}>
          <use href="#graf-pion" />
        </g>
      </g>
      <Farba mgla={0.3} />
      <path d="M0 0H500V500H0ZM16 16V484H484V16Z" fill="#2c332f" fillRule="evenodd" />
      <path d="M20 20H480V480H20Z" fill="none" stroke="#0d100e" strokeWidth="3" />
    </Plotno>
  );
}

const DESKA = 84;

function sloje(ziarno: number, ile: number, dlugosc: number) {
  const los = losowe(ziarno);
  return Array.from({ length: ile }, () => {
    const x = los() * B - 40;
    const y = los() * B;
    const l = dlugosc * (0.4 + los());
    return `M${n(x)} ${n(y)}q${n(l / 2)} ${n((los() - 0.5) * 5)} ${n(l)} 0`;
  }).join("");
}

function Drewno() {
  const deski = Array.from({ length: 6 }, (_, i) => i);
  return (
    <Plotno>
      {deski.map((i) => (
        <rect key={i} y={i * DESKA} width={B} height={DESKA} fill={["#d8c8ab", "#cebd9e", "#dccdb2"][i % 3]} />
      ))}
      <path d={sloje(51, 110, 170)} fill="none" stroke="#a8936d" strokeWidth="1.5" opacity="0.7" />
      <Farba mgla={0.9} rdzen={0.88} />
      <path d={sloje(52, 150, 90)} fill="none" stroke="#dccdb2" strokeWidth="1.8" opacity="0.75" />
      <path d={sloje(53, 70, 120)} fill="none" stroke="#5f5034" strokeWidth="1.2" opacity="0.4" />
      <path d={deski.map((i) => `M0 ${i * DESKA}H${B}`).join("")} stroke="#4a3f2a" strokeWidth="4" opacity="0.75" />
      {deski.map((i) => (
        <g key={i} fill="#5f5034">
          <circle cx="26" cy={i * DESKA + 24} r="3.2" />
          <circle cx="26" cy={i * DESKA + 62} r="3.2" />
          <circle cx="474" cy={i * DESKA + 24} r="3.2" />
          <circle cx="474" cy={i * DESKA + 62} r="3.2" />
        </g>
      ))}
    </Plotno>
  );
}

// Przekrój: podłoże z boku, farba na wierzchu i w porach. Głębokość w px rysunku.
const PW = 600;
const PH = 132;
const GORA = 34;

function wsiakanie(ziarno: number, srednia: number, rozrzut: number, krok: number) {
  const los = losowe(ziarno);
  let d = `M40 ${GORA}Q44 ${GORA - 11} 66 ${GORA - 11}H534Q556 ${GORA - 11} 560 ${GORA}`;
  let y = GORA;
  for (let x = 560; x > 40 + krok; ) {
    const w = krok * (0.7 + los() * 0.6);
    const brzeg = Math.max(0.12, Math.min(1, (x - w - 40) / 80, (560 - x) / 80));
    const g = GORA + (srednia + (los() - 0.5) * 2 * rozrzut) * brzeg;
    const dalej = GORA + (g - GORA) * 0.45;
    d += `C${n(x - w * 0.3)} ${n(y)} ${n(x - w * 0.12)} ${n(g)} ${n(x - w / 2)} ${n(g)}S${n(x - w * 0.7)} ${n(dalej)} ${n(x - w)} ${n(dalej)}`;
    y = dalej;
    x -= w;
  }
  return `${d}L40 ${GORA}Z`;
}
const NA_WIERZCHU = `M40 ${GORA}Q44 ${GORA - 13} 70 ${GORA - 13}H530Q556 ${GORA - 13} 560 ${GORA}Z`;

function Przekroj({ tlo, farba, children }: { tlo: string; farba: string; children?: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${PW} ${PH}`} preserveAspectRatio="xMidYMin slice" className={s.plotno} aria-hidden="true" focusable="false">
      <rect y={GORA} width={PW} height={PH} fill={tlo} />
      {children}
      <path d={farba} fill="#00872f" stroke="#00872f" strokeWidth="2" strokeLinejoin="round" />
      <path d={`M0 ${GORA}H40M560 ${GORA}H${PW}`} stroke="#0d100e" strokeWidth="1.5" opacity="0.5" />
    </svg>
  );
}
const ziarna = (z: number, ile: number) =>
  kropki(z, ile, PW, PH - GORA - 8).replace(/M([\d.]+) ([\d.]+)/g, (_, x, y) => `M${x} ${n(Number(y) + GORA + 6)}`);

export const rysunki: Record<string, { sciana: ReactNode; przekroj: ReactNode }> = {
  tynk: {
    sciana: <Tynk />,
    przekroj: (
      <Przekroj tlo="#dddcd3" farba={wsiakanie(3, 40, 20, 26)}>
        <path d={ziarna(61, 150)} stroke="#b9b8ac" strokeWidth="6" strokeLinecap="round" />
      </Przekroj>
    ),
  },
  cegla: {
    sciana: <Cegla />,
    przekroj: (
      <Przekroj tlo="#c9baaa" farba={wsiakanie(8, 25, 11, 22)}>
        <path d={ziarna(62, 90)} stroke="#b3a290" strokeWidth="4" strokeLinecap="round" />
        <path d={`M190 ${GORA}V${PH}M410 ${GORA}V${PH}`} stroke="#ebe7de" strokeWidth="24" />
        <path d={`M181 ${GORA}h18V88a9 9 0 0 1 -18 0ZM401 ${GORA}h18V80a9 9 0 0 1 -18 0Z`} fill="#00872f" />
      </Przekroj>
    ),
  },
  beton: {
    sciana: <Beton />,
    przekroj: (
      <Przekroj tlo="#c3c8c3" farba={wsiakanie(12, 12, 9, 34)}>
        <path d={ziarna(63, 34)} stroke="#a3aaa4" strokeWidth="13" strokeLinecap="round" />
        <path d={ziarna(64, 60)} stroke="#dfe2de" strokeWidth="5" strokeLinecap="round" />
      </Przekroj>
    ),
  },
  kamien: {
    sciana: <Kamien />,
    przekroj: (
      <Przekroj tlo="#d6cfbf" farba={wsiakanie(17, 46, 13, 18)}>
        <path d={`M0 66Q150 52 300 68T600 62M0 92Q160 80 320 96T600 90M0 116Q180 108 340 120T600 114`} fill="none" stroke="#b4ab97" strokeWidth="2" />
      </Przekroj>
    ),
  },
  metal: {
    sciana: <Metal />,
    przekroj: (
      <Przekroj tlo="#2c332f" farba={NA_WIERZCHU}>
        <rect y={GORA} width={PW} height="16" fill="#eef0ec" />
        <path d={`M0 ${GORA + 16}H${PW}`} stroke="#0d100e" strokeWidth="1.5" />
        <rect y={GORA + 16} width={PW} height="34" fill="#a9b1ac" />
      </Przekroj>
    ),
  },
  szklo: {
    sciana: <Szklo />,
    przekroj: (
      <Przekroj tlo="#c9dcd2" farba={NA_WIERZCHU}>
        <path d={`M60 ${PH}L130 ${GORA}h34L94 ${PH}ZM300 ${PH}L370 ${GORA}h60L360 ${PH}Z`} fill="#fff" opacity="0.5" />
      </Przekroj>
    ),
  },
  drewno: {
    sciana: <Drewno />,
    przekroj: (
      <Przekroj tlo="#d8c8ab" farba={wsiakanie(23, 30, 24, 25)}>
        <path
          d={Array.from({ length: 13 }, (_, i) => `M${i * 50 - 20} ${PH}Q${i * 50 + 6} 80 ${i * 50 + 2} ${GORA}`).join("")}
          fill="none"
          stroke="#a8936d"
          strokeWidth="3"
        />
      </Przekroj>
    ),
  },
};
