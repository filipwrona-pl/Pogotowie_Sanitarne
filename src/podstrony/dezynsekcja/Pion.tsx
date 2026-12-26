"use client";

import { useEffect, useRef } from "react";
import s from "./style.module.css";

// Przekrój pionu w bloku: trzy piętra, po dwa mieszkania, w środku szacht z rurami.
const PIETRA = [12, 162, 312];
const WYS = 138; // wysokość wnętrza
const L = 24; // lewa ściana
const P = 1152; // prawa ściana
const SZACHT = [556, 620];

// Meble rysowane w lewym mieszkaniu; prawe to odbicie. W środkowym pionie nie ma szafek ani okien, tam stoją podpisy.
const lozko = (y: number) =>
  `M52 ${y}V${y - 60}M52 ${y - 14}H184V${y}M184 ${y - 14}V${y - 34}H58V${y - 14}M64 ${y - 34}q2 -13 14 -13h18q12 0 14 13M116 ${y - 34}q4 12 -2 20`;
const okno = (y: number) => `M92 ${y - 124}h56v52h-56zM120 ${y - 124}v52M92 ${y - 102}h56M86 ${y - 72}h68`;
const drzwi = (y: number) => `M270 ${y}V${y - 94}H314V${y}M306 ${y - 48}v6`;
const kuchnia = (y: number) =>
  `M340 ${y}v-92h42v92M340 ${y - 58}h42M347 ${y - 72}v8M347 ${y - 50}v14M396 ${y}v-46h142v46M390 ${y - 46}h154M444 ${y - 46}v46M492 ${y - 46}v46M500 ${y - 46}v-20q0 -8 -9 -8t-9 8v4M474 ${y - 46}q2 9 10 9h22q8 0 10 -9`;
const szafka = (y: number) => `M398 ${y - 122}h72v34h-72zM434 ${y - 122}v34`;

const meble = PIETRA.map((g, i) => {
  const y = g + WYS;
  return lozko(y) + drzwi(y) + kuchnia(y) + (i === 1 ? "" : okno(y) + szafka(y));
});

const TRASY = ["M564 262H588V112H544", "M588 262V412H544", "M588 262H636", "M225 148V74", "M225 312V338"];
// Odcinki na ciemnym tle zajętego mieszkania
const TRASY_JASNE = ["M530 262H550", "M225 230V158", "M225 270V300"];

function Owadzik({ x, y, kat, jasny }: { x: number; y: number; kat: number; jasny?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${kat})`} className={jasny ? s.owadzikJasny : s.owadzik}>
      <path d="M-5 -5L-10 -9M-5 0H-11M-5 5L-10 10M5 -5L10 -9M5 0H11M5 5L10 10" strokeWidth="1.6" />
      <ellipse rx="5.4" ry="8" cy="1.5" />
      <circle r="3.4" cy="-7.5" />
    </g>
  );
}

export function Pion() {
  const ref = useRef<HTMLDivElement>(null);

  // Drogi owadów odsłaniają się raz, gdy rysunek wchodzi na ekran.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.trasy = "czeka";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        el.dataset.trasy = "graj";
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.trasy;
    };
  }, []);

  return (
    <div
      ref={ref}
      data-bez-pojaw
      className={s.pion}
      role="img"
      aria-label="Przekrój bloku: owady z jednego mieszkania przechodzą do sąsiadów wzdłuż rur i przez szczeliny w stropie"
    >
      <div className={s.pionPlansza} aria-hidden="true">
        <svg viewBox="0 0 1176 462" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {PIETRA.map((g) => (
            <g key={g} fill="#fff">
              <rect x={L} y={g} width={SZACHT[0] - L} height={WYS} />
              <rect x={SZACHT[1]} y={g} width={P - SZACHT[1]} height={WYS} />
            </g>
          ))}
          <rect x={L} y={PIETRA[1]} width={SZACHT[0] - L} height={WYS} className={s.zajete} />
          <g className={s.meble}>
            <path d={meble[0] + meble[2]} />
            <path d={meble.join("")} transform="translate(1176 0) scale(-1 1)" />
            <path d={meble[1]} className={s.mebleZajete} />
          </g>
          <g className={s.mury}>
            {[6, 156, 306, 456].map((y) => (
              <path key={y} d={`M12 ${y}H1164`} />
            ))}
            <path d="M18 6V456M1158 6V456" />
            <path d="M556 6V456M620 6V456" strokeWidth="4" />
          </g>
          <path d="M576 0V462M600 0V462" className={s.rury} />
          <g className={s.trasy}>
            {TRASY.map((d) => (
              <path key={d} d={d} />
            ))}
            <path d={TRASY_JASNE.join("")} className={s.trasyJasne} />
          </g>
          <Owadzik x={225} y={250} kat={0} jasny />
          <Owadzik x={514} y={262} kat={90} jasny />
          <g className={s.trasyOwady}>
            <Owadzik x={530} y={112} kat={-90} />
            <Owadzik x={530} y={412} kat={-90} />
            <Owadzik x={656} y={262} kat={90} />
            <Owadzik x={225} y={54} kat={0} />
            <Owadzik x={225} y={354} kat={180} />
          </g>
        </svg>
        <span className={`${s.etykieta} ${s.etykietaCiemna}`} style={{ left: "34%", top: "37.5%" }}>
          Tu są owady
        </span>
        <span className={s.etykieta} style={{ left: "55%", top: "37.5%" }}>
          wzdłuż rur
        </span>
        <span className={`${s.etykieta} max-lg:hidden`} style={{ left: "20.5%", top: "4.5%" }}>
          szparą w stropie
        </span>
      </div>
    </div>
  );
}
