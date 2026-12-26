import s from "./style.module.css";

// Rysunek elewacji z napisem i trzema kadrami do zdjęć. 130 px to około metra.
const OKNA = [70, 470, 800, 1010];

const rogi = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x} ${y + r}V${y}H${x + r}M${x + w - r} ${y}H${x + w}V${y + r}M${x + w} ${y + h - r}V${y + h}H${x + w - r}M${x + r} ${y + h}H${x}V${y + h - r}`;

export function Elewacja() {
  return (
    <div className={s.elewacja} role="img" aria-label="Rysunek ściany budynku z napisem sprayem i zaznaczonymi trzema kadrami do zdjęć">
      <svg viewBox="0 0 1240 560" fill="none" stroke="#bfe3cb" strokeWidth="1.5" aria-hidden="true" focusable="false">
        <path d="M-600 526H1840M-600 470H172M298 470H1840M-600 76H1840M-600 88H1840" />
        <path d="M172 526V246H298V526M184 526V258H286V526M184 300H286M235 300V526" />
        <path d="M160 526V234H310V526" opacity="0.5" />
        <circle cx="226" cy="412" r="4" />
        {OKNA.map((x) => (
          <path key={x} d={`M${x} 0V44H${x + 130}V0M${x + 65} 0V44M${x - 10} 44H${x + 140}V54H${x - 10}Z`} />
        ))}
        <path d="M980 470V170H1140V470M980 320H1140M1060 170V470M970 470H1150" opacity="0.5" />
        <g transform="translate(388 214) scale(0.31)" style={{ color: "#3dcb6e" }}>
          <use href="#graf-ostry" />
        </g>
        <path d={rogi(132, 118, 790, 424, 34)} stroke="#fff" strokeWidth="3" />
        <path d={rogi(548, 214, 132, 176, 20)} stroke="#fff" strokeWidth="3" />
        <path d="M352 526V216M342 526H362M342 216H362" stroke="#fff" strokeWidth="2" />
        {[461, 396, 331, 266].map((y) => (
          <path key={y} d={`M346 ${y}H358`} stroke="#fff" strokeWidth="2" />
        ))}
      </svg>
      <span aria-hidden="true" className={s.kadrNapis} style={{ left: "13%", top: "23.6%" }}>
        Z daleka
      </span>
      <span aria-hidden="true" className={`${s.kadrNapis} ${s.nadKadrem}`} style={{ left: "44.2%", top: "38.2%" }}>
        Z bliska
      </span>
      <span aria-hidden="true" className={`${s.kadrNapis} ${s.nadKadrem}`} style={{ left: "27.4%", top: "38.2%" }}>
        Wysokość
      </span>
    </div>
  );
}
