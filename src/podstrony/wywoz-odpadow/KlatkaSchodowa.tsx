import s from "./style.module.css";

// Przekrój klatki schodowej. Piętra leżą dokładnie na dolnych krawędziach czterech wierszy tekstu obok.
const PIETRO = 190;
const POZIOMY = [180, 370, 560, 750];
const LEWA = 24;
const PRAWA = 420;
const SPOCZNIK = 134; // koniec półpiętra
const BIEG = 286; // początek podestu na piętrze
const STOPNI = 8;
const DX = (BIEG - SPOCZNIK) / STOPNI;
const DY = PIETRO / 2 / STOPNI;

// Bieg schodów: od półpiętra w prawo w dół (kierunek 1) albo w górę (kierunek -1).
const bieg = (y: number, kierunek: 1 | -1) =>
  `M${SPOCZNIK} ${y}` +
  Array.from({ length: STOPNI }, () => (kierunek === 1 ? `v${DY}h${DX}` : `h${DX}v${-DY}`)).join("");
const porecz = (y: number, kierunek: 1 | -1) =>
  `M${SPOCZNIK} ${y - 40}L${BIEG} ${y - 40 + (kierunek * PIETRO) / 2}`;

export function KlatkaSchodowa() {
  const polpietra = POZIOMY.slice(1).map((y) => y - PIETRO / 2);
  return (
    <svg
      viewBox="0 0 560 752"
      role="img"
      aria-label="Rysunek klatki schodowej w przekroju: na półpiętrze pod trzecim piętrem kanapa ustawiona na schodach, niżej czekają meble, a przed wejściem jest szlaban"
      className={s.klatka}
      fill="none"
    >
      {/* biegi z tyłu */}
      <g className={s.tyl}>
        {polpietra.map((y) => (
          <path key={y} d={bieg(y, -1) + porecz(y, -1)} />
        ))}
      </g>
      {/* mury, podesty i półpiętra */}
      <path className={s.mur} d={`M${LEWA} 0V750M${PRAWA} 0V660`} />
      <path
        className={s.strop}
        d={
          POZIOMY.slice(0, 3)
            .map((y) => `M${BIEG} ${y}H560`)
            .join("") +
          polpietra.map((y) => `M${LEWA} ${y}H${SPOCZNIK}`).join("") +
          "M0 750H560"
        }
      />
      {/* biegi z przodu */}
      <g className={s.przod}>
        {polpietra.map((y, i) => (
          <path key={y} d={bieg(y, 1) + (i ? porecz(y, 1) : "")} />
        ))}
        {/* drzwi mieszkań i okna na półpiętrach */}
        {POZIOMY.slice(0, 2).map((y) => (
          <path key={y} d={`M352 ${y}v-88h48v88M390 ${y - 42}v6`} />
        ))}
        {polpietra.map((y) => (
          <path key={y} d={`M52 ${y - 82}h34v40h-34zM69 ${y - 82}v40`} />
        ))}
        {/* otwarte drzwi wejściowe */}
        <path d="M420 660h34v90" />
      </g>
      {/* kanapa na zakręcie */}
      <g className={s.mebel} transform="translate(212 323) rotate(32)">
        <path d="M-62 -52q0 -10 10 -10h104q10 0 10 10v28h-124z" />
        <path d="M-74 -40q0 -7 7 -7h7q7 0 7 7v18h106v-18q0 -7 7 -7h7q7 0 7 7v30q0 5 -5 5h-138q-5 0 -5 -5z" />
        <path d="M0 -62v40M-60 -5v6M60 -5v6" />
      </g>
      {/* meble czekające na pierwszym piętrze */}
      <g className={s.mebel}>
        <path d="M352 560v-46h62v46zM352 529h62M352 544h62M380 521h6M380 536h6M380 552h6" />
        <path d="M362 514v-20h42v20M362 494v-24M362 504h42" />
        <rect x="318" y="462" width="18" height="98" rx="6" transform="rotate(8 327 560)" />
      </g>
      {/* szlaban przed wejściem */}
      <g className={s.przod}>
        <path d="M530 750v-52h12v52" />
        <path className={s.ramie} d="M536 704L476 634" />
      </g>
    </svg>
  );
}
