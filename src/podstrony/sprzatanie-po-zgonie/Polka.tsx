import type { ReactNode } from "react";
import s from "./style.module.css";

// Półka z rzeczami: dwie połowy rysunku stoją obok siebie, a na telefonie jedna nad drugą.
// Każda połowa ma układ 600 × 230, deska leży na dole.
const POLOWY: { rysunek: ReactNode; podpisy: { tekst: string; x: number }[] }[] = [
  {
    podpisy: [
      { tekst: "Dokumenty", x: 112 },
      { tekst: "Zdjęcia", x: 316 },
      { tekst: "Listy", x: 494 },
    ],
    rysunek: (
      <>
        <path d="M46 50H84V230H46ZM84 50H122V230H84Z" />
        <path d="M54 74H76V122H54ZM92 74H114V122H92Z" />
        <circle cx="65" cy="196" r="7" />
        <circle cx="103" cy="196" r="7" />
        <path d="M122 230L150 58L184 64L157 230" />
        <path d="M152 88L172 91L166 130L146 127Z" />
        <path d="M238 88H394V230H238Z" strokeWidth="2.4" />
        <path d="M256 106H376V212H256Z" />
        <circle cx="298" cy="144" r="13" />
        <circle cx="338" cy="150" r="11" />
        <path d="M274 212C274 180 284 168 298 168S321 180 321 212M321 186C325 176 331 171 338 171C351 171 359 182 359 212" />
        <path d="M430 142H558V230H430Z" strokeWidth="2.4" />
        <path d="M430 142L494 194L558 142M430 230L476 180M558 230L512 180" />
        <path d="M444 142V118H572V206H558" />
      </>
    ),
  },
  {
    podpisy: [
      { tekst: "Biżuteria", x: 112 },
      { tekst: "Klucze", x: 286 },
      { tekst: "Telefon i laptop", x: 478 },
    ],
    rysunek: (
      <>
        <path d="M38 158H186V230H38Z" strokeWidth="2.4" />
        <path d="M38 158L56 84H204L186 158" />
        <path d="M50 148L64 94H192L179 148Z" opacity="0.6" />
        <path d="M100 186H124V204H100ZM38 176H100M124 176H186" />
        <path d="M70 158C74 196 90 188 92 158" />
        <g transform="translate(-14 0)">
          <path d="M236 196H364C360 220 340 230 300 230S240 220 236 196Z" strokeWidth="2.4" />
          <circle cx="288" cy="166" r="19" />
          <circle cx="288" cy="166" r="9" />
          <path d="M302 154L344 122L352 132L344 138L350 146L341 153L335 145L308 165" />
        </g>
        <path d="M418 222H566L556 230H428Z" strokeWidth="2.4" />
        <path d="M430 222V122H554V222" strokeWidth="2.4" />
        <path d="M441 133H543V211H441Z" />
        <path d="M380 138H410V230H380Z" />
        <path d="M390 146H400" />
      </>
    ),
  },
];

export function Polka() {
  return (
    <div className={s.polka}>
      {POLOWY.map((p, i) => (
        <div key={i} className={s.polowa}>
          <svg viewBox="0 0 600 230" fill="none" aria-hidden="true">
            {p.rysunek}
          </svg>
          <ul>
            {p.podpisy.map((x) => (
              <li key={x.tekst} style={{ left: `${(x.x / 6).toFixed(2)}%` }}>
                {x.tekst}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
