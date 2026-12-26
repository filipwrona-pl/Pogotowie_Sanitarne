"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { bezSierot } from "@/lib/tekst";
import s from "./style.module.css";

// Masa 1 m³ w kg: dolna i górna granica.
const RODZAJE = [
  { id: "swiezy", nazwa: "Świeży", opis: "dopiero spadł", od: 100, do: 200 },
  { id: "osiadly", nazwa: "Osiadły", opis: "leży od kilku dni", od: 200, do: 350 },
  { id: "mokry", nazwa: "Mokry", opis: "po odwilży", od: 400, do: 800 },
  { id: "lod", nazwa: "Lód", opis: "zamarznięta warstwa", od: 900, do: 900 },
] as const;

const OSOBA = 80;
const AUTO = 1.5;

const zaokr = (kg: number) => (kg < 100 ? Math.round(kg / 5) * 5 : Math.round(kg / 10) * 10);
const liczba = (n: number) => {
  const [calosc, ulamek] = String(n).split(".");
  return calosc.replace(/\B(?=(\d{3})+$)/g, "\u00a0") + (ulamek ? `,${ulamek}` : "");
};
const tony = (t: number) => liczba(t < 10 ? Math.max(0.1, Math.round(t * 10) / 10) : Math.round(t));
const odmiana = (n: number, [jeden, kilka, wiele]: readonly [string, string, string]) =>
  n === 1 ? jeden : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? kilka : wiele;

function osoby(kg: number) {
  const n = Math.round(kg / OSOBA);
  if (n < 1) return "To mniej niż waży jedna dorosła osoba.";
  if (n === 1) return "Tak, jakby na każdym metrze dachu stała dorosła osoba.";
  return `Tak, jakby na każdym metrze dachu ${odmiana(n, ["stała", "stały", "stało"])} ${n}\u00a0${odmiana(n, ["dorosła osoba", "dorosłe osoby", "dorosłych osób"])}.`;
}

function auta(t: number) {
  const n = Math.round(t / AUTO);
  if (n < 1) return "To mniej niż waży samochód osobowy.";
  return `Mniej więcej tyle ${odmiana(n, ["waży", "ważą", "waży"])} ${liczba(n)}\u00a0${odmiana(n, ["samochód osobowy", "samochody osobowe", "samochodów osobowych"])}.`;
}

// Wyświetlana liczba dogania wynik w ok. 300 ms.
function usePlynna(cel: number) {
  const [wartosc, setWartosc] = useState(cel);
  const teraz = useRef(cel);
  useEffect(() => {
    const od = teraz.current;
    if (od === cel) return;
    const czas = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 300;
    const start = performance.now();
    let klatka = requestAnimationFrame(function krok(t) {
      const p = czas ? Math.min(1, Math.max(0, (t - start) / czas)) : 1;
      teraz.current = od + (cel - od) * (1 - (1 - p) ** 3);
      setWartosc(teraz.current);
      if (p < 1) klatka = requestAnimationFrame(krok);
    });
    return () => cancelAnimationFrame(klatka);
  }, [cel]);
  return wartosc;
}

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

export function WagaSniegu() {
  const [rodzaj, setRodzaj] = useState<(typeof RODZAJE)[number]["id"]>("mokry");
  const [cm, setCm] = useState(30);
  const [pole, setPole] = useState("200");

  const r = RODZAJE.find((x) => x.id === rodzaj) ?? RODZAJE[2];
  const od = zaokr((r.od * cm) / 100);
  const max = zaokr((r.do * cm) / 100);
  const plynna = usePlynna(max);
  const m2 = Number(pole) || 0;
  const tOd = (od * m2) / 1000;
  const tDo = (max * m2) / 1000;

  return (
    <div className={s.waga}>
      <div className={s.wynik}>
        <p className={s.kg}>
          <span className={s.przyimek}>{od === max ? "około" : "nawet"}</span>
          <span className={s.wielka} aria-hidden="true">
            {liczba(plynna === max ? max : Math.round(plynna))}
            <span className={s.jednostka}> kg</span>
          </span>
          <span className="sr-only">{liczba(max)} kg</span>
          <span className={s.naMetr}>na każdy metr kwadratowy</span>
        </p>
        <p className="mt-3 max-w-[460px] text-lg text-na-czarnym">
          {bezSierot(osoby(max))} {od === max ? null : `Dolna granica dla takiego śniegu to ${liczba(od)}\u00a0kg.`}
        </p>
      </div>

      <div className={s.rysunek}>
        <svg viewBox="10 20 672 566" fill="none" role="img" aria-label={`Wycinek dachu metr na metr, na nim ${cm} cm śniegu`}>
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
            <g className={s.slup} data-rodzaj={rodzaj} style={{ transform: `translateY(${(WYS - cm) * PX}px)` } as CSSProperties}>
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
          <g className={s.miara} style={{ transform: `translateY(${-cm * PX}px)` }}>
            <text x={CX - 240} y={CY - 8} textAnchor="end">
              {cm} cm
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
            <span className="liczby text-[22px]" aria-hidden="true">
              {cm} cm
            </span>
          </div>
          <input
            id="grubosc"
            type="range"
            min={5}
            max={80}
            step={5}
            value={cm}
            onChange={(e) => setCm(Number(e.target.value))}
            aria-valuetext={`${cm} cm, ${od === max ? "około" : "nawet"} ${max} kg na metr kwadratowy`}
            className={s.suwak}
            style={{ "--p": `${((cm - 5) / 75) * 100}%` } as CSSProperties}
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
              <button key={x.id} type="button" aria-pressed={x.id === rodzaj} onClick={() => setRodzaj(x.id)} className={s.wybor}>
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
              value={pole}
              onChange={(e) => setPole(e.target.value.replace(/\D/g, "").slice(0, 5))}
            />
            <span aria-hidden="true">m²</span>
            <span className="sr-only">metrów kwadratowych</span>
          </span>
          <output htmlFor="grubosc powierzchnia" className={s.tony}>
            {m2 ? (
              <>
                <span className="liczby block text-[36px] leading-tight font-extrabold tracking-tight lg:text-[44px]">
                  {tony(tOd) === tony(tDo) ? `około ${tony(tDo)}` : `od ${tony(tOd)} do ${tony(tDo)}`}
                  {"\u00a0t"}
                </span>
                <span className="mt-1 block text-na-czarnym">{bezSierot(auta(tDo))}</span>
              </>
            ) : (
              <span className="block text-na-czarnym">Wpisz powierzchnię, a policzymy cały dach.</span>
            )}
          </output>
        </div>
      </div>
    </div>
  );
}
