"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { bezSierot } from "@/lib/tekst";
import s from "./style.module.css";
import { zrodla } from "./zrodla";

const OKNO = { x: 120, y: 16, szer: 820, wys: 744 };
// Podłogi kolejnych kondygnacji od 2. piętra do piwnicy; każda ma 130 jednostek w świetle.
const PODLOGI = [300, 440, 580, 710];

const MURY = [
  "M150 160V720H820V160M160 170V290M160 310V430M160 450V570M160 590V710H810V590M810 570V450M810 430V310M810 290V170",
  "M160 170H810M160 300H810M160 310H810M160 440H810M160 450H810M160 590H810M160 580H810",
  "M686 170V300M694 170V300M686 310V440M694 310V440M686 450V580M694 450V580M686 590V710M694 590V710",
  "M122 160L485 30L848 160ZM156 160L485 42L814 160",
  "M612 75V36H644V87",
].join("");

const GRUNT = "M-1200 580H150M820 580H850M940 580H956";
// Na wąskich ekranach ulica i rura biegną do krawędzi wyspy; na szerokim obok stoi tekst.
const DALEJ = "M956 580H2400M956 735H2400M956 748H2400";

// Dwa biegi schodów na kondygnację.
const SCHODY = PODLOGI.map((b) => {
  const wys = b === 710 ? 120 : 130;
  const pol = wys / 2;
  const bieg = (x: number, y: number, kier: 1 | -1) =>
    `M${x} ${y}` + Array.from({ length: 6 }, () => `v${(-pol / 6).toFixed(2)}h${kier * 15}`).join("");
  return bieg(706, b, 1) + bieg(796, b - pol, -1);
}).join("");

const pralka = (b: number) =>
  `M188 ${b}V${b - 52}H236V${b}M188 ${b - 40}H236M199 ${b - 20}a13 13 0 1 0 26 0a13 13 0 1 0 -26 0`;
const wanna = (b: number) => `M180 ${b - 36}H284M188 ${b - 36}V${b - 14}Q188 ${b - 6} 198 ${b - 6}H266Q276 ${b - 6} 276 ${b - 14}V${b - 36}M196 ${b - 36}V${b - 58}H208V${b - 52}M200 ${b - 6}V${b}M264 ${b - 6}V${b}`;
const drzwi = (b: number) => `M334 ${b - 130}V${b - 84}M342 ${b - 130}V${b - 84}M334 ${b - 84}H342`;
const okno = (x: number, b: number) => `M${x} ${b - 76}h64v42h-64zM${x + 32} ${b - 76}v42`;
const kanapa = (x: number, b: number) =>
  `M${x} ${b - 6}V${b - 34}Q${x} ${b - 40} ${x + 6} ${b - 40}H${x + 92}Q${x + 98} ${b - 40} ${x + 98} ${b - 34}V${b - 6}ZM${x} ${b - 20}H${x + 98}M${x + 8} ${b - 6}v6M${x + 90} ${b - 6}v6`;
const lampa = (b: number) => `M606 ${b - 130}V${b - 106}M588 ${b - 92}Q590 ${b - 106} 606 ${b - 106}Q622 ${b - 106} 624 ${b - 92}Z`;
const stol = (x: number, b: number) => `M${x} ${b - 34}H${x + 84}M${x + 8} ${b - 34}V${b}M${x + 76} ${b - 34}V${b}`;

const WYPOSAZENIE = [
  wanna(300), drzwi(300), okno(500, 300), kanapa(374, 300), lampa(300),
  pralka(440), "M262 402H300M268 402Q270 416 281 416Q292 416 294 402M281 416V440", drzwi(440), okno(500, 440), stol(374, 440), lampa(440),
  wanna(580), drzwi(580), okno(500, 580), kanapa(578, 580), lampa(580),
  // piwnica: regał, kartony, kratka ściekowa
  "M184 710V622H268V710M184 650H268M184 680H268M196 650V636H208V650M216 650V632H230V650M240 680V664H256V680",
  "M540 710V664H596V710M596 710V676H640V710M548 664V632H590V664M560 664V654H576V664M610 676V686H624V676",
  "M356 710V716H388V710M364 710V716M372 710V716M380 710V716",
].join("");

// Pion kanalizacyjny, rura pod piwnicą i studzienka przed domem.
const RURY = "M308 170V735H360M316 170V735M308 735V748H860M316 735H364V720M380 720V735H860M930 735H956M930 748H956M860 588V752H930V588M850 580H940V588H850ZM880 608H910M880 630H910M880 652H910M880 674H910";

const DESZCZ = "M200 34l-10 22M262 20l-10 22M296 52l-8 18M236 74l-10 22M176 92l-10 22M388 18l-8 18";
const procent = (v: number, od: number, zakres: number) => `${(((v - od) / zakres) * 100).toFixed(2)}%`;

export function Przekroj() {
  const [nr, ustawNr] = useState(1);
  const rysunek = useRef<HTMLDivElement>(null);
  const zakladki = useRef<(HTMLButtonElement | null)[]>([]);
  const z = zrodla[nr];

  // Woda rusza, gdy przekrój wchodzi na ekran. Bez skryptu i przy ograniczonym ruchu od razu widać całą drogę.
  useEffect(() => {
    const el = rysunek.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.6) return;
    el.dataset.ruch = "czeka";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        el.dataset.ruch = "graj";
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.ruch;
    };
  }, []);

  const wybierz = (i: number) => {
    if (rysunek.current) rysunek.current.dataset.ruch = "graj";
    ustawNr(i);
  };

  const klawisz = (e: KeyboardEvent) => {
    const krok = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    const cel = e.key === "Home" ? 0 : e.key === "End" ? zrodla.length - 1 : krok ? (nr + krok + zrodla.length) % zrodla.length : null;
    if (cel === null) return;
    e.preventDefault();
    wybierz(cel);
    zakladki.current[cel]?.focus();
  };

  return (
    <div data-bez-pojaw className={s.przekroj}>
      <div role="tablist" aria-label="Skąd jest woda" onKeyDown={klawisz} className={s.zakladki}>
        {zrodla.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => {
              zakladki.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`zrodlo-${x.id}`}
            aria-selected={i === nr}
            aria-controls={`opis-${x.id}`}
            tabIndex={i === nr ? 0 : -1}
            onClick={() => wybierz(i)}
            className={s.zakladka}
          >
            {bezSierot(x.nazwa)}
          </button>
        ))}
      </div>

      <div ref={rysunek} className={s.rysunek}>
        <svg viewBox={`${OKNO.x} ${OKNO.y} ${OKNO.szer} ${OKNO.wys}`} fill="none" role="img" aria-label={`Przekrój budynku. ${z.nazwa}: ${z.droga}`}>
          <path d={GRUNT} className={s.mur} />
          <path d={DALEJ} className={`${s.cienka} ${s.dalej}`} />
          <path d={WYPOSAZENIE + SCHODY} className={s.cienka} />
          <path d={RURY} className={s.cienka} />
          <path d={MURY} className={s.mur} />
          <g key={z.id}>
            {z.id === "dach" && <path d={DESZCZ} className={s.deszcz} />}
            {z.kaluze.map((k) => (
              <rect
                key={`${k.x}-${k.y}`}
                x={k.x}
                y={k.y}
                width={k.szer}
                height={k.wys ?? 8}
                className={k.wys ? s.poziom : s.kaluza}
                style={{ "--od": `${k.od}s` } as CSSProperties}
              />
            ))}
            {z.linie.map((d, i) => (
              <path key={d} d={d} pathLength={1} className={s.struga} style={{ "--od": `${i * 0.14}s` } as CSSProperties} />
            ))}
            {z.krople.map(([x, y]) => (
              <path key={`${x}-${y}`} d={`M${x} ${y - 16}c5 9 9 13 9 19a9 9 0 0 1 -18 0c0 -6 4 -10 9 -19z`} className={s.kropla} />
            ))}
          </g>
        </svg>
        {z.pietra.map((nazwa, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`${s.pietro} ${i === z.twoje ? s.twoje : ""}`}
            style={{ left: procent(352, OKNO.x, OKNO.szer), top: procent(PODLOGI[i] - (i === 3 ? 112 : 122), OKNO.y, OKNO.wys) }}
          >
            {nazwa}
          </span>
        ))}
        {zrodla.map((x, i) => (
          <button
            key={x.id}
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => wybierz(i)}
            data-wybrany={i === nr}
            className={s.punkt}
            style={{ left: procent(x.punkt[0], OKNO.x, OKNO.szer), top: procent(x.punkt[1], OKNO.y, OKNO.wys) }}
          />
        ))}
      </div>

      <div className={s.opisy}>
        {zrodla.map((x, i) => (
          <div key={x.id} role="tabpanel" id={`opis-${x.id}`} aria-labelledby={`zrodlo-${x.id}`} data-widoczny={i === nr} className={s.opis}>
            <p className="text-[18px] leading-[1.5] font-semibold text-white">{bezSierot(x.droga)}</p>
            <dl className="mt-5 grid gap-4">
              {(
                [
                  ["Co zamknąć", x.zamknij],
                  ["Kogo zawiadomić", x.zawiadom],
                  ["Co my robimy", x.my],
                ] as const
              ).map(([co, tekst]) => (
                <div key={co}>
                  <dt className="font-semibold text-zielony-na-czarnym">{co}</dt>
                  <dd className="text-mieta-tekst">{bezSierot(tekst)}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
