import s from "./style.module.css";

// Kamienica w rzucie ukośnym. Wymiary w metrach: x wzdłuż frontu, y w głąb (front ma y = D), z w górę.
// Śnieg, liście, ptaki i oznaczenia prac to warstwy, które włącza data-mies na ramce (style.module.css).
const S = 20;
const A = 0.88;
const B = 0.42;
const OX = 328;
const OY = 326;
const L = 19;
const D = 10;
const H = 12.3;
const KALENICA = 16.2;
const OKAP = { y: D + 0.7, z: H - 0.25 };
const SPADEK = (KALENICA - OKAP.z) / (OKAP.y - D / 2);

const n = (v: number) => Math.round(v * 10) / 10;
type Punkt = readonly [number, number, number];
const p = ([x, y, z]: Punkt) => `${n(OX + (x - y) * A * S)} ${n(OY + ((x + y) * B - z) * S)}`;
const pole = (...punkty: Punkt[]) => `M${punkty.map(p).join("L")}Z`;
const lamana = (...punkty: Punkt[]) => `M${punkty.map(p).join("L")}`;

const front = (x1: number, x2: number, z1: number, z2: number, y = D) => pole([x1, y, z1], [x2, y, z1], [x2, y, z2], [x1, y, z2]);
const bok = (y1: number, y2: number, z1: number, z2: number, x = L) => pole([x, y1, z1], [x, y2, z1], [x, y2, z2], [x, y1, z2]);

// Układy na ścianie szczytowej i na połaci: 1 jednostka = 1 metr.
const [sx0, sy0] = p([L, D, 0]).split(" ");
const NA_SZCZYCIE = `matrix(${A * S} ${-B * S} 0 ${S} ${sx0} ${sy0})`;
const [px0, py0] = p([0, D / 2, KALENICA]).split(" ");
const NA_POLACI = `matrix(${A * S} ${B * S} ${-A * S} ${n((B + SPADEK) * S)} ${px0} ${py0})`;

const PIETRA = [0.9, 3.5, 6.1, 8.7];
const OKNA_FRONT = PIETRA.flatMap((z) => [2.4, 6].map((x) => front(x - 0.8, x + 0.8, z + 0.6, z + 2))).join("");
const PARTER = front(12.6, 14.2, 1.5, 2.9) + PIETRA.map((z) => front(16.4, 17.8, z + 0.6, z + 2)).join("");
const DRZWI_BALKONU = PIETRA.slice(1).map((z) => front(12.5, 14.4, z, z + 2.1)).join("");
const OKNA_BOK = PIETRA.slice(1).flatMap((z) => [2.8, 7.2].map((y) => bok(y - 0.7, y + 0.7, z + 0.6, z + 2))).join("");
const SZYBY = [3.2, 4.95, 6.7, 8.45].flatMap((z) => [front(8.7, 10.05, z, z + 1.55), front(10.15, 10.9, z, z + 1.55)]).join("");

const BALKON = { x1: 12, x2: 15, y: D + 1.25 };

// Falujący brzeg śniegu wzdłuż okapu.
const BRZEG = Array.from({ length: 27 }, (_, i) => {
  const x = L + 0.6 - (i / 26) * (L + 1.1);
  return [x, OKAP.y + 0.16, OKAP.z + 0.02 - 0.2 * Math.abs(Math.sin(i * 1.7))] as Punkt;
});
const GRUB = 0.62;

const SOPLE = [0.6, 1.1, 1.7, 3.4, 3.9, 4.3, 7.2, 7.7, 11.3, 11.8, 12.2, 15.6, 16.1, 16.7, 18.2]
  .map((x, i) => {
    const d = [1.1, 1.9, 0.8, 1.5, 0.9, 0.6, 1.3, 0.7, 0.9, 1.7, 0.8, 1.2, 2, 0.9, 1.3][i];
    return pole([x - 0.16, OKAP.y, OKAP.z - 0.2], [x + 0.16, OKAP.y, OKAP.z - 0.2], [x, OKAP.y, OKAP.z - 0.2 - d]);
  })
  .join("");

// Powtarzalne losowanie, żeby drzewo wyglądało tak samo na serwerze i w przeglądarce.
function losowe(ziarno: number) {
  let a = ziarno;
  return () => {
    a = (a * 16807) % 2147483647;
    return a / 2147483647;
  };
}

type Lisc = { x: number; y: number; r: number };
const drzewo = (() => {
  const los = losowe(77);
  const galezie: string[][] = [[], [], [], [], [], []];
  const liscie: Lisc[] = [];
  const [x0, y0] = p([-3, D + 1.6, 0]).split(" ").map(Number);
  const rosnij = (x: number, y: number, kat: number, dl: number, poziom: number) => {
    const x2 = x + Math.cos(kat) * dl;
    const y2 = y + Math.sin(kat) * dl;
    galezie[poziom].push(`M${n(x)} ${n(y)}L${n(x2)} ${n(y2)}`);
    if (poziom >= 3) liscie.push({ x: n(x2 + (los() - 0.5) * 8), y: n(y2 + (los() - 0.5) * 8), r: n(los() * 180) });
    if (poziom === 5) return;
    const ile = poziom === 0 ? 3 : 2;
    for (let i = 0; i < ile; i++) {
      const odchyl = ile === 3 ? (i - 1) * 0.55 : (i ? 1 : -1) * (0.3 + los() * 0.28);
      rosnij(x2, y2, kat + odchyl, dl * (poziom ? 0.76 : 0.5) * (0.86 + los() * 0.28), poziom + 1);
    }
  };
  rosnij(x0, y0, -Math.PI / 2, 82, 0);
  return { galezie: galezie.map((g) => g.join("")), liscie, x0, y0 };
})();

const NA_ZIEMI = (() => {
  const los = losowe(4021);
  return Array.from({ length: 34 }, () => {
    const [x, y] = p([-5 + los() * 9, D + 0.9 + los() * 2.4, 0]).split(" ").map(Number);
    return { x, y, r: n(los() * 180) };
  });
})();
const W_RYNNIE = Array.from({ length: 24 }, (_, i) => {
  const [x, y] = p([0.2 + i * 0.78, OKAP.y + 0.1, OKAP.z + 0.12 + (i % 3) * 0.08]).split(" ").map(Number);
  return { x, y, r: (i * 53) % 180 };
});

const Liscie = ({ lista }: { lista: Lisc[] }) => (
  <>
    {lista.map((l) => (
      <ellipse key={`${l.x}-${l.y}`} rx="4.6" ry="2.5" transform={`translate(${l.x} ${l.y}) rotate(${l.r})`} />
    ))}
  </>
);

function Golab({ x, y, odwroc }: { x: number; y: number; odwroc?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${odwroc ? -1 : 1} 1)`}>
      <path
        className={s.ptak}
        d="M-13 -5C-8 -9 -2 -13 2 -15C4 -16 4 -21 8 -22C11 -22.500 13 -20.500 13 -18.500L16 -17L13 -16C13 -12 13 -8 9 -5C5 -2 -1 -2.500 -4 -4L-14 -3Z"
      />
      <path className={s.ptakSkrzydlo} d="M-13 -5C-7 -9 -2 -11 3 -10C4 -6 -3 -4 -13 -5Z" />
      <path className={s.ptakNogi} d="M2 -3V0M6 -3.500V0" />
    </g>
  );
}

const xy = (t: Punkt) => {
  const [x, y] = p(t).split(" ").map(Number);
  return { x, y };
};

export function Kamienica() {
  const { x0, y0 } = drzewo;
  return (
    <svg viewBox="0 0 740 634" aria-hidden="true" focusable="false">
      <path className={s.ziemia} d={pole([-5.2, -1.2, 0], [L + 2.6, -1.2, 0], [L + 2.6, D + 3.6, 0], [-5.2, D + 3.6, 0])} />
      <g className={s.sniegZiemia}>
        <path className={s.bialy} d={pole([-5.2, -1.2, 0.15], [L + 2.6, -1.2, 0.15], [L + 2.6, D + 3.6, 0.15], [-5.2, D + 3.6, 0.15])} />
        <path
          className={s.cien}
          d={`${front(-5.2, L + 2.6, -0.1, 0.15, D + 3.6)}${bok(-1.2, D + 3.6, -0.1, 0.15, L + 2.6)}`}
        />
        <path className={s.sciezka} d={pole([8.8, D, 0.15], [10.8, D, 0.15], [10.8, D + 3.6, 0.15], [8.8, D + 3.6, 0.15])} />
      </g>

      {/* bryła */}
      <path className={s.front} d={front(0, L, 0, H)} />
      <path className={s.bok} d={pole([L, D, 0], [L, 0, 0], [L, 0, H], [L, D / 2, KALENICA], [L, D, H])} />
      <path className={s.cokol} d={front(0, L, 0, 0.8)} />
      <path className={s.cokolBok} d={bok(0, D, 0, 0.8)} />
      <path className={s.okno} d={OKNA_FRONT + PARTER + DRZWI_BALKONU + OKNA_BOK} />
      <path className={s.okno} d={front(8.9, 10.7, 0.1, 2.5)} />
      <path className={s.szyby} d={SZYBY} />

      {/* balkony, na najwyższym siatka */}
      {PIETRA.slice(1).map((z) => (
        <g key={z}>
          <path className={s.plyta} d={pole([BALKON.x1, D, z], [BALKON.x2, D, z], [BALKON.x2, BALKON.y, z], [BALKON.x1, BALKON.y, z])} />
          <path className={s.balustrada} d={front(BALKON.x1, BALKON.x2, z - 0.15, z + 1, BALKON.y)} />
          <path className={s.balustradaBok} d={bok(D, BALKON.y, z - 0.15, z + 1, BALKON.x2)} />
        </g>
      ))}
      <g className={s.siatka}>
        <path
          d={[
            ...Array.from({ length: 11 }, (_, i) => lamana([BALKON.x1 + i * 0.3, BALKON.y, 9.7], [BALKON.x1 + i * 0.3, BALKON.y, 10.9])),
            ...Array.from({ length: 5 }, (_, i) => lamana([BALKON.x1, BALKON.y, 9.7 + i * 0.3], [BALKON.x2, BALKON.y, 9.7 + i * 0.3], [BALKON.x2, D, 9.7 + i * 0.3])),
            ...Array.from({ length: 4 }, (_, i) => lamana([BALKON.x2, D + i * 0.35, 9.7], [BALKON.x2, D + i * 0.35, 10.9])),
          ].join("")}
        />
      </g>

      {/* rury spustowe */}
      {[0.35, L - 0.35].map((x) => (
        <path key={x} className={s.rynna} d={lamana([x, OKAP.y, OKAP.z - 0.1], [x, D, OKAP.z - 1.1], [x, D, 0.1])} />
      ))}

      {/* napis na ścianie szczytowej */}
      <g transform={NA_SZCZYCIE}>
        <path
          className={s.napis}
          d="M2.9 -3.35H1.1V-1.35H3M1.1 -2.4H2.6M3.9 -3.45V-1.35H5.6M7.6 -3.3C6.3 -3.3 6.2 -1.3 7.5 -1.25C8.9 -1.2 9 -3.3 7.6 -3.3Z"
        />
      </g>

      {/* strych z gniazdem */}
      <path className={s.okno} d={bok(4.1, 5.9, 12.5, 14.1)} />
      <g transform={`translate(${xy([L, 5, 12.55]).x} ${xy([L, 5, 12.55]).y})`}>
        <g className={s.ptaki}>
          <Golab x={0} y={-3} />
        </g>
        <path className={s.gniazdo} d="M-13 -6C-9 5 9 1 13 -13M-15 -3C-8 8 11 3 15 -12M-11 -7L4 1M-5 -7L10 -4M3 -9L-8 1M11 -12L1 2" />
      </g>

      {/* dach */}
      <path className={s.polac} d={pole([-0.5, D / 2, KALENICA], [L + 0.6, D / 2, KALENICA], [L + 0.6, OKAP.y, OKAP.z], [-0.5, OKAP.y, OKAP.z])} />
      <path
        className={s.dachowki}
        d={Array.from({ length: 6 }, (_, i) => {
          const y = D / 2 + 0.85 * (i + 1);
          const z = KALENICA - SPADEK * 0.85 * (i + 1);
          return lamana([-0.5, y, z], [L + 0.6, y, z]);
        }).join("")}
      />
      <path
        className={s.wiatrownica}
        d={pole(
          [L + 0.6, OKAP.y, OKAP.z],
          [L + 0.6, D / 2, KALENICA],
          [L + 0.6, -0.7, OKAP.z],
          [L + 0.6, -0.7, OKAP.z - 0.35],
          [L + 0.6, D / 2, KALENICA - 0.4],
          [L + 0.6, OKAP.y, OKAP.z - 0.35],
        )}
      />

      <g className={s.sople}>
        <path className={s.sopel} d={SOPLE} />
      </g>
      <path className={`${s.rynna} ${s.rynnaPozioma}`} d={lamana([-0.6, OKAP.y + 0.12, OKAP.z - 0.12], [L + 0.7, OKAP.y + 0.12, OKAP.z - 0.12])} />
      <g className={s.lisciRynna}>
        <Liscie lista={W_RYNNIE} />
      </g>

      {/* śnieg na dachu */}
      <g className={s.sniegDach}>
        <path
          className={s.cien}
          d={pole(
            [L + 0.6, OKAP.y, OKAP.z],
            [L + 0.6, D / 2, KALENICA],
            [L + 0.6, -0.7, OKAP.z],
            [L + 0.6, -0.7, OKAP.z + GRUB * 0.7],
            [L + 0.6, D / 2, KALENICA + GRUB],
            [L + 0.6, OKAP.y, OKAP.z + GRUB],
          )}
        />
        <path
          className={s.bialy}
          d={pole([-0.5, D / 2, KALENICA + GRUB], [L + 0.6, D / 2, KALENICA + GRUB], [L + 0.6, OKAP.y, OKAP.z + GRUB], ...BRZEG, [-0.5, OKAP.y, OKAP.z + GRUB])}
        />
      </g>
      <g className={s.sniegPlaty} transform={NA_POLACI}>
        <path
          className={s.bialy}
          d="M0.300 0.200C2 0 4.500 0.100 5.200 0.500C5.600 1.200 4.200 1.500 3.600 2.200C2.900 2.900 1.500 2.300 0.900 1.700C0.300 1.300 0 0.700 0.300 0.200ZM9 3.600C10.200 3 12.600 3.200 13.400 3.900C14 4.700 13.600 5.500 12.400 5.550C11 5.600 9.200 5.600 8.600 5C8.200 4.500 8.400 3.900 9 3.600ZM14.800 0.300C16 0 18.200 0 19 0.400C19.400 1.500 18.600 2.400 17.500 2.200C16.300 2.100 14.200 1.400 14.800 0.300ZM1.500 4.600C2.600 4.200 4.300 4.500 4.600 5C4.700 5.500 2.500 5.600 1.500 5.500C0.900 5.400 0.900 4.900 1.500 4.600Z"
        />
      </g>

      {/* kominy */}
      {[4.4, 14.6].map((x) => (
        <g key={x}>
          <path className={s.komin} d={front(x, x + 1.3, KALENICA - 1, KALENICA + 1.7, D / 2 + 0.6)} />
          <path className={s.kominBok} d={bok(D / 2 - 0.5, D / 2 + 0.6, KALENICA - 0.6, KALENICA + 1.7, x + 1.3)} />
          <path
            className={s.kominGora}
            d={pole([x, D / 2 + 0.6, KALENICA + 1.7], [x + 1.3, D / 2 + 0.6, KALENICA + 1.7], [x + 1.3, D / 2 - 0.5, KALENICA + 1.7], [x, D / 2 - 0.5, KALENICA + 1.7])}
          />
        </g>
      ))}

      <g className={s.ptaki}>
        <Golab x={xy([8.6, 5, KALENICA]).x} y={xy([8.6, 5, KALENICA]).y} />
        <Golab x={xy([10.2, 5, KALENICA]).x} y={xy([10.2, 5, KALENICA]).y} odwroc />
        <Golab x={xy([13.4, BALKON.y, 9.7]).x} y={xy([13.4, BALKON.y, 9.7]).y} />
      </g>

      {/* drzewo */}
      <g className={s.pien}>
        {drzewo.galezie.map((d, i) => (
          <path key={i} d={d} strokeWidth={[9, 5.5, 3.6, 2.4, 1.6, 1.1][i]} />
        ))}
      </g>
      <g className={s.korona}>
        <circle cx={x0 - 26} cy={y0 - 132} r="38" />
        <circle cx={x0 + 28} cy={y0 - 128} r="36" />
        <circle cx={x0 + 2} cy={y0 - 168} r="44" />
        <circle cx={x0} cy={y0 - 120} r="34" />
      </g>
      <g className={`${s.liscie} ${s.lisciePierwsze}`}>
        <Liscie lista={drzewo.liscie.filter((_, i) => i % 3 === 0)} />
      </g>
      <g className={`${s.liscie} ${s.liscieReszta}`}>
        <Liscie lista={drzewo.liscie.filter((_, i) => i % 3 !== 0)} />
      </g>
      <g className={`${s.liscie} ${s.liscieZiemia}`}>
        <Liscie lista={NA_ZIEMI} />
      </g>

      {/* linie do podpisów */}
      <path className={`${s.linka} ${s.zSniegiem}`} d={`M556 88V${xy([13, 6.5, KALENICA - SPADEK * 1.5]).y}`} />
      <path className={`${s.linka} ${s.zRynnami}`} d={`M92 118L${p([0.2, OKAP.y, OKAP.z])}`} />
      <path className={`${s.linka} ${s.zGniazdami}`} d={`M662 188L${p([L, 4.2, 13.3])}`} />
      <path className={`${s.linka} ${s.zOknami}`} d={`M208 574L${p([9.4, D, 3.4])}`} />
      <path className={`${s.linka} ${s.zNapisem}`} d={`M640 562L${p([L, 3.4, 1.1])}`} />
    </svg>
  );
}
