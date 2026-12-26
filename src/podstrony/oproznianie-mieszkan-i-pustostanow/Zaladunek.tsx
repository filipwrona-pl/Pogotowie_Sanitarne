"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma } from "@/lib/dane";
import { J, Rzecz, type Rysunek } from "./Rzeczy";
import s from "./style.module.css";

// Rzeczy z jednego miejsca tworzą blok o pełnej wysokości skrzyni (10 jednostek), więc bloki
// zawsze stoją obok siebie bez dziur. Pozycje liczone od lewej krawędzi bloku i od sufitu skrzyni.
const DLUGOSC = 28;
type Miejsce = {
  id: string;
  nazwa: string;
  biernik: string;
  rzeczy: string[];
  szer: number;
  blok: [Rysunek, number, number][];
};

const miejsca: Miejsce[] = [
  {
    id: "mieszkanie",
    nazwa: "Mieszkanie",
    biernik: "mieszkanie",
    rzeczy: ["szafa", "kanapa", "lodówka"],
    szer: 14,
    blok: [["szafa", 9, 0], ["kanapa", 0, 6], ["lodowka", 5, 0], ["karton5x3", 0, 3], ["karton5x3", 0, 0]],
  },
  {
    id: "piwnica",
    nazwa: "Piwnica",
    biernik: "piwnicę",
    rzeczy: ["stara pralka", "regał ze słoikami"],
    szer: 6,
    blok: [["pralka", 3, 6], ["skrzynka", 0, 6], ["regal", 0, 0]],
  },
  {
    id: "strych",
    nazwa: "Strych",
    biernik: "strych",
    rzeczy: ["kufer", "zwinięty dywan"],
    szer: 6,
    blok: [["kufer", 0, 6], ["dywan", 0, 4], ["obraz", 3, 0], ["karton3x4", 0, 0]],
  },
  {
    id: "garaz",
    nazwa: "Garaż",
    biernik: "garaż",
    rzeczy: ["stół warsztatowy", "rower"],
    szer: 6,
    blok: [["stol", 0, 6], ["narzedzia", 3, 4], ["narzedzia", 0, 4], ["rower", 0, 0]],
  },
  {
    id: "komorka",
    nazwa: "Komórka lokatorska",
    biernik: "komórkę lokatorską",
    rzeczy: ["narty", "walizka"],
    szer: 4,
    blok: [["narty", 3, 0], ["walizka", 0, 6], ["karton3x3", 0, 3], ["karton3x3", 0, 0]],
  },
  {
    id: "budynek",
    nazwa: "Budynek do remontu",
    biernik: "budynek do remontu",
    rzeczy: ["łóżko", "szafki kuchenne"],
    szer: 8,
    blok: [["lozko", 0, 6], ["szafka", 4, 0], ["krzeslo", 0, 0]],
  },
];

const wyliczenie = (l: string[]) => (l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} i\u00a0${l.at(-1)}`);

// Ładujemy od kabiny do tyłu. Blok, który nie mieści się w pierwszym aucie, trafia do drugiego.
function uloz(wybrane: string[]) {
  const wolne = [DLUGOSC, DLUGOSC];
  const gdzie = new Map<string, { auto: number; x: number }>();
  for (const id of wybrane) {
    const m = miejsca.find((x) => x.id === id)!;
    const auto = wolne[0] >= m.szer ? 0 : 1;
    wolne[auto] -= m.szer;
    gdzie.set(id, { auto, x: wolne[auto] });
  }
  return gdzie;
}

function Auto({ nr, gdzie }: { nr: number; gdzie: ReturnType<typeof uloz> }) {
  return (
    <svg viewBox="0 0 780 330" fill="none" className={s.auto}>
      {/* wnętrze skrzyni i stelaż plandeki */}
      <path className={s.wnetrze} d="M34 34h562v204H34z" />
      <path className={s.stelaz} d="M146 34v204M258 34v204M370 34v204M482 34v204" />
      <g transform="translate(34 36)">
        {miejsca.flatMap((m) => {
          const p = gdzie.get(m.id);
          const jest = p?.auto === nr;
          return m.blok.map(([co, x, y], i) => (
            <g
              key={`${m.id}-${i}`}
              className={s.rzecz}
              data-jest={jest}
              style={
                {
                  "--x": `${((jest ? p.x : -8) + x) * J}px`,
                  "--y": `${y * J}px`,
                  "--i": i,
                } as CSSProperties
              }
            >
              <Rzecz co={co} />
            </g>
          ));
        })}
      </g>
      {/* dach, przednia ściana i podłoga skrzyni */}
      <path className={s.skrzynia} d="M30 32h568v208" />
      <path className={s.podloga} d="M28 241h572" />
      {/* opuszczona klapa */}
      <path className={s.klapa} d="M27 246v40" />
      <path className={s.linia} d="M44 250h556v14H44zM230 264v10M330 264v10M430 264v10" />
      <rect className={s.zbiornik} x="262" y="264" width="112" height="24" rx="5" />
      {/* kabina */}
      <path
        className={s.kabina}
        d="M608 278V112q0-12 12-12h52q12 0 18 10l30 56 34 12q14 5 14 20v80h-17a35 35 0 0 0-70 0z"
      />
      <path className={s.szyba} d="M640 116h30q7 0 10 6l24 46h-64z" />
      <path className={s.linia} d="M632 108v162M712 172v62M644 188h16M608 246h73" />
      <path className={s.szyba} d="M756 194l11 6v16h-14z" />
      <path className={s.linia} d="M640 100v-9h22v9" />
      <path className={s.linia} d="M712 146h9v24h-9" />
      {/* koła */}
      <path className={s.nadkole} d="M94 278q2-34 40-34t40 34" />
      {[134, 716].map((x) => (
        <g key={x}>
          <circle className={s.opona} cx={x} cy="282" r="30" />
          <circle className={s.felga} cx={x} cy="282" r="16" />
          <circle className={s.sruba} cx={x} cy="282" r="4" />
        </g>
      ))}
            <path className={s.droga} d="M0 313.5h780" />
    </svg>
  );
}

export function Zaladunek() {
  const [wybrane, setWybrane] = useState<string[]>(["mieszkanie"]);
  const ref = useRef<HTMLDivElement>(null);
  const gdzie = uloz(wybrane);
  const dwa = [...gdzie.values()].some((p) => p.auto === 1);
  const lista = wybrane.map((id) => miejsca.find((m) => m.id === id)!);

  // Pierwszy załadunek raz, gdy auto wchodzi na ekran. Bez skryptu skrzynia jest już załadowana.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.8) return;
    el.dataset.pusta = "";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        delete el.dataset.pusta;
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -45% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.pusta;
    };
  }, []);

  const przelacz = (id: string) =>
    setWybrane((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  return (
    <div data-bez-pojaw className={s.uklad}>
      <div role="group" aria-label="Miejsca do opróżnienia" className={s.miejsca}>
        {miejsca.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={wybrane.includes(m.id)}
            onClick={() => przelacz(m.id)}
            className={s.miejsce}
          >
            <span className={s.kratka} aria-hidden="true">
              <Check strokeWidth={3} />
            </span>
            {m.nazwa}
          </button>
        ))}
      </div>

      <div
        ref={ref}
        role="img"
        aria-label="Rysunek auta z otwartą skrzynią, w której układają się rzeczy z zaznaczonych miejsc"
        data-dwa={dwa}
        className={s.scena}
      >
        <div className={s.pierwsze}>
          <Auto nr={0} gdzie={gdzie} />
        </div>
        <div className={s.drugie}>
          <Auto nr={1} gdzie={gdzie} />
        </div>
      </div>

      <div className={s.opis}>
        <h3 className="text-[22px] leading-tight">Tak możesz zacząć rozmowę</h3>
        <p aria-live="polite" className={s.zdanie}>
          {lista.length
            ? `„Dzień dobry, mam do opróżnienia ${wyliczenie(lista.map((m) => m.biernik))}. Są tam między innymi ${wyliczenie(
                lista.flatMap((m) => (lista.length > 3 ? m.rzeczy.slice(0, 1) : m.rzeczy)),
              )}.”`
            : "Zaznacz choć jedno miejsce, a tutaj pojawi się gotowe zdanie."}
        </p>
        <p className="mt-3 text-tekst-2 lg:mb-6">
          Dodaj jeszcze miejscowość, piętro i&nbsp;to, czy jest winda.
        </p>
        <PrzyciskOdslon href={firma.telefonHref} className="mt-5 w-full sm:w-auto lg:mt-auto lg:self-start">
          Zadzwoń: <span className="liczby">{firma.telefon}</span>
        </PrzyciskOdslon>
      </div>

      <p className={s.uwaga}>
        Rysunek jest umowny. Liczbę kursów i&nbsp;cenę ustalimy, gdy poznamy szczegóły.
      </p>
    </div>
  );
}
