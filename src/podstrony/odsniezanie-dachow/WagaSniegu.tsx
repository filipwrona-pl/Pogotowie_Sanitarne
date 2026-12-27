import type { CSSProperties } from "react";
import { bezSierot } from "@/lib/tekst";
import { napisy, RODZAJE, START } from "./masa";
import { Przelicznik } from "./Przelicznik";
import s from "./style.module.css";

// Rzut izometryczny: metr na metr dachu i słup śniegu nad nim.
const CX = 350;
const CY = 330;
const PX = 2.4; // px na centymetr
const pkt = (x: number, y: number, z = 0) =>
  `${(CX + (x - y) * 0.866 * PX).toFixed(1)} ${(CY + (x + y) * 0.5 * PX - z * PX).toFixed(1)}`;
const wielokat = (...p: string[]) => `M${p.join("L")}Z`;
const B = 50;
const D = 77; // połowa boku wycinka dachu
const WYS = 80;

const lewaSciana = (g: number, d: number) => wielokat(pkt(-D, D, g), pkt(D, D, g), pkt(D, D, d), pkt(-D, D, d));
const prawaSciana = (g: number, d: number) => wielokat(pkt(D, D, g), pkt(D, -D, g), pkt(D, -D, d), pkt(D, D, d));
const ukosne = Array.from({ length: 11 }, (_, i) => -D + i * 14);
const OCIEPLENIE = ukosne
  .map((v) => `M${pkt(v, D, -16)}L${pkt(v + 7, D, -4)}L${pkt(v + 14, D, -16)}M${pkt(D, v, -16)}L${pkt(D, v + 7, -4)}L${pkt(D, v + 14, -16)}`)
  .join("");
const warstwy = (z: number) => `M${pkt(-B, B, z)}L${pkt(B, B, z)}L${pkt(B, -B, z)}`;

const KROPKI = [
  [-38, 6], [-20, 13], [-4, 5], [14, 16], [32, 8], [44, 19], [-44, 24], [-28, 31], [-8, 27], [8, 36], [26, 29], [40, 40],
  [-34, 46], [-14, 52], [2, 47], [20, 58], [36, 53], [-42, 63], [-22, 69], [-2, 66], [16, 75], [34, 70],
] as const;

const n = napisy(START);

export function WagaSniegu() {
  return (
    <Przelicznik className={s.waga} style={{ "--cm": START.cm } as CSSProperties}>
      <div className={s.wynik}>
        <p className={s.kg}>
          <span data-pole="okolo" className={s.przyimek}>
            {n.okolo}
          </span>
          <span className={s.wielka} aria-hidden="true">
            <span data-plynna="">{n.kg}</span>
            <span className={s.jednostka}> kg</span>
          </span>
          <span className="sr-only">
            <span data-pole="kg">{n.kg}</span> kg
          </span>
          <span className={s.naMetr}>na każdy metr kwadratowy</span>
        </p>
        <p className="mt-3 max-w-[460px] text-lg text-na-czarnym">
          <span data-pole="osoby">{n.osoby}</span> <span data-pole="dolna">{n.dolna}</span>
        </p>
      </div>

      <div className={s.rysunek}>
        <svg viewBox="10 20 672 566" fill="none" role="img" aria-label={n.rysunek}>
          <defs>
            <clipPath id="nad-dachem">
              <path d={`M0 -300H700V${CY}L${pkt(B, -B)}L${pkt(B, B)}L${pkt(-B, B)}L0 ${CY}Z`} />
            </clipPath>
          </defs>
          <path d={wielokat(pkt(-D, -D), pkt(D, -D), pkt(D, D), pkt(-D, D))} className={s.polac} />
          <path d={lewaSciana(0, -3)} className={s.papa} />
          <path d={prawaSciana(0, -3)} className={s.papa} />
          <path d={lewaSciana(-3, -17)} className={s.ocieplenie} />
          <path d={prawaSciana(-3, -17)} className={s.ocieplenie} />
          <path d={OCIEPLENIE} className={s.kreski} />
          <path d={lewaSciana(-17, -22)} className={s.papa} />
          <path d={prawaSciana(-17, -22)} className={s.papa} />
          <g clipPath="url(#nad-dachem)">
            <g className={s.slup}>
              <path className={s.lewa} d={wielokat(pkt(-B, B, WYS), pkt(B, B, WYS), pkt(B, B), pkt(-B, B))} />
              <path className={s.prawa} d={wielokat(pkt(B, B, WYS), pkt(B, -B, WYS), pkt(B, -B), pkt(B, B))} />
              <path className={s.gora} d={wielokat(pkt(-B, -B, WYS), pkt(B, -B, WYS), pkt(B, B, WYS), pkt(-B, B, WYS))} />
              <g className={s.faktura} data-dla="swiezy">
                {KROPKI.map(([v, z]) => (
                  <g key={`${v}-${z}`}>
                    <circle r="2.6" transform={`translate(${pkt(v, B, WYS - z)})`} />
                    <circle r="2.6" transform={`translate(${pkt(B, -v, WYS - z)})`} />
                  </g>
                ))}
              </g>
              <path className={s.faktura} data-dla="osiadly" d={[5, 12, 21, 28, 39, 47, 58, 67, 74].map((z) => warstwy(WYS - z)).join("")} />
              <path
                className={s.faktura}
                data-dla="mokry"
                d={KROPKI.map(([v, z]) => `M${pkt(v, B, WYS - z)}v${8 + (z % 11)}M${pkt(B, -v, WYS - z)}v${8 + ((z * 3) % 11)}`).join("")}
              />
              <path
                className={s.faktura}
                data-dla="lod"
                d={`M${pkt(-30, B, 80)}L${pkt(-12, B, 58)}L${pkt(-26, B, 30)}L${pkt(4, B, 0)}M${pkt(-12, B, 58)}L${pkt(20, B, 44)}L${pkt(B, B, 62)}M${pkt(20, B, 44)}L${pkt(30, B, 12)}M${pkt(B, 24, 80)}L${pkt(B, 8, 60)}L${pkt(B, 22, 34)}L${pkt(B, 2, 6)}M${pkt(B, 8, 60)}L${pkt(B, -26, 50)}L${pkt(B, -B, 70)}M${pkt(-10, -B, 80)}L${pkt(2, -8, 80)}L${pkt(-30, B, 80)}M${pkt(2, -8, 80)}L${pkt(B, 24, 80)}`}
              />
              <path className={s.miarka} d={`M${CX - 232} ${CY - WYS * PX + 1}h20m-10 0v400`} />
            </g>
          </g>
          <path className={s.miarka} d={`M${CX - 232} ${CY}h20`} />
          <g className={s.miara}>
            <text data-pole="cm" x={CX - 240} y={CY - 8} textAnchor="end">
              {n.cm}
            </text>
            <text className={s.metr} x={CX - 82} y={CY + 42} textAnchor="middle">
              1 m
            </text>
            <text className={s.metr} x={CX + 82} y={CY + 42} textAnchor="middle">
              1 m
            </text>
          </g>
        </svg>
      </div>

      <div className={s.ustawienia}>
        <div>
          <div className="flex items-baseline justify-between gap-4 text-lg font-semibold">
            <label htmlFor="grubosc">Grubość warstwy</label>
            <span data-pole="cm" className="liczby text-[22px]" aria-hidden="true">
              {n.cm}
            </span>
          </div>
          <input
            id="grubosc"
            type="range"
            min={5}
            max={80}
            step={5}
            defaultValue={START.cm}
            autoComplete="off"
            aria-valuetext={n.grubosc}
            className={s.suwak}
          />
          <div aria-hidden="true" className="flex justify-between text-sm text-na-czarnym">
            <span>5 cm</span>
            <span>80 cm</span>
          </div>
        </div>
        <div>
          <p id="rodzaj-sniegu" className="text-lg font-semibold">
            Jaki śnieg leży na dachu
          </p>
          <div role="group" aria-labelledby="rodzaj-sniegu" className="mt-3 grid grid-cols-2 gap-2">
            {RODZAJE.map((x) => (
              <button key={x.id} type="button" data-wybor={x.id} aria-pressed={x.id === START.rodzaj} className={s.wybor}>
                <span className="block text-lg leading-tight font-semibold">{x.nazwa}</span>
                <span className="block text-sm leading-snug">{bezSierot(x.opis)}</span>
              </button>
            ))}
          </div>
        </div>
        <div className={s.powierzchnia}>
          <label htmlFor="powierzchnia" className="text-lg font-semibold">
            Powierzchnia dachu
          </label>
          <span className={s.pole}>
            <input
              id="powierzchnia"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              defaultValue={START.m2}
            />
            <span aria-hidden="true">m²</span>
            <span className="sr-only">metrów kwadratowych</span>
          </span>
          <output htmlFor="grubosc powierzchnia" className={s.tony}>
            <span
              data-pole="tony"
              className="liczby block text-[36px] leading-tight font-extrabold tracking-tight empty:hidden lg:text-[44px]"
            >
              {n.tony}
            </span>
            <span data-pole="auta" className="mt-1 block text-na-czarnym">
              {n.auta}
            </span>
          </output>
        </div>
      </div>
    </Przelicznik>
  );
}
