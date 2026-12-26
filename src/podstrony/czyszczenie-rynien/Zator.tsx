"use client";

import { useState, type ReactNode } from "react";
import { bezSierot } from "@/lib/tekst";
import { Lisc } from "./Lisc";
import s from "./style.module.css";

export type Objaw = { objaw: string; miejsce: string; znaczy: string; robimy: ReactNode };

// Rura w przekroju: wylot, kolanko i odcinek przy ścianie aż do ziemi.
const CALA = "M430 142V214L340 284V668";
// Woda nad zatorem w każdym z objawów (po indeksie).
const WODA = ["", "M430 142V214L385 249", "", "M340 330V612"];
const MIEJSCE = ["M-20 90V140H476V90", "M430 196V214L340 284V304", "M398 140H462L446 186H414Z", "M340 540V646"];

const LISCIE: [number, number, number, number, boolean?][][] = [
  [
    [252, 120, 70, 0.9], [284, 108, -30, 1, true], [312, 122, 100, 0.9], [342, 108, 20, 1], [368, 122, -64, 1, true],
    [398, 108, 44, 1], [424, 122, -20, 1.05], [450, 110, 80, 0.9, true], [40, 122, 64, 0.8], [96, 118, -50, 0.85, true],
  ],
  [[400, 240, 40, 0.8, true], [382, 250, -40, 0.85], [364, 266, 96, 0.8, true], [348, 280, 10, 0.75]],
  [[418, 134, 60, 0.85, true], [442, 138, -30, 0.8], [428, 158, 8, 0.8, true]],
  [[334, 620, 30, 0.8], [346, 600, -50, 0.8, true], [336, 582, 84, 0.75], [345, 640, 100, 0.75, true]],
];

const ETYKIETY = [
  { nazwa: "Rynna", x: 40, y: 176 },
  { nazwa: "Kolanko", x: 432, y: 262 },
  { nazwa: "Lej", x: 480, y: 172 },
  { nazwa: "Rura przy ziemi", x: 376, y: 586 },
];

function Rysunek({ stan }: { stan: number }) {
  const warstwa = (i: number) => `${s.warstwa} ${i === stan ? s.widac : ""}`;
  return (
    <svg viewBox="0 0 640 720" fill="none" aria-hidden="true">
      {/* dach i ściana */}
      <g className={s.tlo}>
        <path d="M-20 80H470M-20 46H440M-20 12H410M470 80L400 0" />
        {[0, 1].map((r) => (
          <path
            key={r}
            d={Array.from({ length: 11 }, (_, i) => `M${-20 + i * 42 + r * 21} ${80 - r * 34}q21 -14 42 0`).join("")}
          />
        ))}
        <path d="M-20 140V668M392 150V210M392 270V668" />
        <path d="M66 262H232V470H66ZM149 262V470M52 470H246M66 340H232" />
        <path d="M-20 612H324M356 612H392" />
      </g>

      {/* mokra ściana przy kolanku */}
      <g className={`${warstwa(1)} ${s.plama}`}>
        <path d="M322 262C292 268 276 296 280 330C284 368 268 392 276 424C284 458 312 448 316 420C320 400 324 392 324 372V300Z" />
        <path d="M356 306C376 318 386 340 380 366C376 390 384 408 374 426C364 440 356 428 356 410Z" />
        <path className={s.krople} d="M292 474V488M306 462V474M368 446V460" />
      </g>

      {/* rura: obrys i wnętrze */}
      <path d={CALA} className={s.obrys} />
      <path d={CALA} className={s.wnetrze} />
      <path d="M398 140H462L446 186H414Z" className={s.lejRys} />
      {WODA.map((d, i) => d && <path key={i} d={d} className={`${s.slup} ${warstwa(i)}`} />)}

      {/* rynna i poziom wody w każdym stanie */}
      <path d="M-20 90V140H476V90" className={s.obrysLinia} />
      <path d="M-20 94H476" className={`${s.lustro} ${warstwa(0)}`} />
      <path d="M-20 95H474V139H-20Z" className={`${s.ton} ${warstwa(0)}`} />
      <path d="M-20 112H474V139H-20Z" className={`${s.ton} ${warstwa(1)}`} />
      <path d="M-20 124H474V139H-20Z" className={`${s.ton} ${warstwa(2)}`} />
      <path d="M-20 86H-10M470 86H482" className={s.obrysLinia} />

      {/* przelewanie */}
      <g className={`${s.struga} ${warstwa(0)}`}>
        <path d="M160 92V236M184 92V204M208 92V286M300 92V232M322 92V196" />
      </g>
      {/* bąble i cienka strużka */}
      <g className={`${s.bable} ${warstwa(2)}`}>
        <path d="M430 190V214L340 284V640" />
        <circle cx="430" cy="204" r="6" />
        <circle cx="398" cy="240" r="8" />
        <circle cx="362" cy="266" r="5" />
        <circle cx="336" cy="318" r="8" />
        <circle cx="346" cy="352" r="5" />
        <circle cx="337" cy="402" r="6" />
      </g>
      {/* kałuża */}
      <g className={`${s.kaluza} ${warstwa(3)}`}>
        <path d="M120 668C132 650 214 648 262 650C300 640 388 640 430 650C500 648 566 652 584 668Z" />
        <path d="M322 566C300 580 296 620 292 648M358 566C378 580 384 620 390 648" />
      </g>

      {/* obejmy, czyszczak, ziemia */}
      <g className={s.obrysLinia}>
        <path d="M318 372H362M318 500H362M320 292H360" />
        <path d="M-20 668H640" />
        <path d="M640 668H1300" className="lg:hidden" />
      </g>
      <path
        className={`${s.tlo} ${s.grunt}`}
        d={Array.from({ length: 46 }, (_, i) => `M${i * 28} 682L${i * 28 - 16} 706`).join("")}
      />

      {MIEJSCE.map((d, i) => (
        <path key={i} d={d} className={`${s.miejsce} ${i === 1 || i === 3 ? s.miejsceRura : ""} ${warstwa(i)}`} />
      ))}
      {LISCIE.map((grupa, i) => (
        <g key={i} className={`${s.zator} ${warstwa(i)}`}>
          {grupa.map(([x, y, kat, skala, pelny]) => (
            <Lisc key={`${x}-${y}`} x={x} y={y} kat={kat} skala={skala} pelny={pelny} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function Zator({ objawy, children }: { objawy: Objaw[]; children: ReactNode }) {
  const [stan, setStan] = useState(0);
  return (
    <div className={s.zatorUklad}>
      <div className={s.zatorNaglowek}>{children}</div>
      <div
        data-bez-pojaw
        className={s.rysunek}
        role="img"
        aria-label={`Przekrój rynny i rury spustowej. Zaznaczone miejsce: ${ETYKIETY[stan].nazwa.toLowerCase()}.`}
      >
        <Rysunek stan={stan} />
        {ETYKIETY.map((e, i) => (
          <span
            key={e.nazwa}
            aria-hidden="true"
            className={`${s.etykieta} ${i === stan ? s.etykietaWybrana : ""}`}
            style={{ left: `${(e.x / 640) * 100}%`, top: `${(e.y / 720) * 100}%` }}
          >
            {e.nazwa}
          </span>
        ))}
      </div>
      <div data-bez-pojaw className={s.wybor}>
        <div role="group" aria-label="Co widzisz przy rynnie?" className={s.przyciski}>
          {objawy.map((o, i) => (
            <button key={o.objaw} type="button" aria-pressed={i === stan} aria-controls="zator-wynik" onClick={() => setStan(i)}>
              {bezSierot(o.objaw)}
            </button>
          ))}
        </div>
        <div id="zator-wynik" aria-live="polite" className={s.wyniki}>
          {objawy.map((o, i) => (
            <div key={o.objaw} className={`${s.wynik} ${i === stan ? s.wynikWidac : ""}`}>
              <h3 className="text-[22px] leading-[1.2] sm:text-[28px]">{o.miejsce}</h3>
              <p className="mt-3 text-mieta-tekst sm:text-lg">{o.znaczy}</p>
              <p className="mt-3 sm:text-lg">{o.robimy}</p>
            </div>
          ))}
        </div>
      </div>
      <noscript>
        <style>{`.${s.wynik}{visibility:visible!important;opacity:1!important;grid-area:auto!important;margin-bottom:24px}`}</style>
      </noscript>
    </div>
  );
}
