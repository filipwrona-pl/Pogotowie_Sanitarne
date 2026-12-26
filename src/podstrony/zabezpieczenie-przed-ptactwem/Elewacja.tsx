"use client";

import { useEffect, useRef, useState } from "react";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { Stoi } from "./Golab";
import { miejsca, type Miejsce } from "./miejsca";
import s from "./style.module.css";

type Id = Miejsce["id"];

const kolce = (x1: number, x2: number, y: number) => {
  let d = `M${x1} ${y}H${x2}`;
  for (let x = x1 + 6; x <= x2 - 5; x += 10) d += `M${x} ${y}l-5 -19M${x} ${y}v-23M${x} ${y}l5 -19`;
  return d;
};

const KOLCE: Partial<Record<Id, string>> = {
  rynna: kolce(24, 696, 236),
  parapet: kolce(108, 264, 432) + kolce(456, 612, 432),
  gzyms: kolce(36, 684, 512),
};

// Wymiary siatek: otwór okna strychu i cały balkon.
const SIATKI: Partial<Record<Id, [number, number, number, number]>> = {
  strych: [306, 96, 108, 96],
  balkon: [84, 562, 292, 224],
};

const PTAKI: { id: Id; x: number; y: number; lewo?: true }[] = [
  { id: "strych", x: 330, y: 192 },
  { id: "rynna", x: 130, y: 234 },
  { id: "rynna", x: 560, y: 234, lewo: true },
  { id: "parapet", x: 158, y: 430 },
  { id: "parapet", x: 530, y: 430, lewo: true },
  { id: "gzyms", x: 214, y: 510, lewo: true },
  { id: "gzyms", x: 580, y: 510 },
  { id: "balkon", x: 120, y: 694 },
  { id: "balkon", x: 270, y: 694, lewo: true },
];

const POLA: Record<Id, [number, number, number, number]> = {
  strych: [280, 40, 160, 160],
  rynna: [16, 206, 688, 52],
  parapet: [100, 290, 520, 160],
  gzyms: [28, 478, 664, 62],
  balkon: [76, 556, 308, 250],
};

const okno = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y}h${w}v${h}h${-w}ZM${x + 9} ${y + 9}h${w - 18}v${h - 9}M${x + 9} ${y + h}V${y + 9}M${x + w / 2} ${y + 9}V${y + h}M${x + 9} ${y + 48}h${w - 18}`;

export function Elewacja() {
  const ref = useRef<HTMLDivElement>(null);
  const [wybrane, setWybrane] = useState<Id>("balkon");
  const [gotowe, setGotowe] = useState<Id[]>(["balkon"]);

  // Siatka na balkonie rozpina się raz, gdy rysunek wchodzi na ekran.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.czeka = "";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        delete el.dataset.czeka;
        obserwator.disconnect();
      },
      { threshold: 0.55 },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.czeka;
    };
  }, []);

  const wybierz = (id: Id) => {
    if (ref.current) delete ref.current.dataset.czeka;
    setWybrane(id);
    setGotowe((g) => (g.includes(id) ? g : [...g, id]));
  };
  const jest = (id: Id) => (gotowe.includes(id) ? "tak" : "nie");

  return (
    <>
      <div ref={ref} data-bez-pojaw className={s.elewacja}>
        <svg viewBox="0 0 720 860" fill="none" aria-hidden="true" focusable="false">
          <defs>
            <pattern id="oczka" width="13" height="13" patternUnits="userSpaceOnUse">
              <path d="M0 6.5L6.500 0L13 6.500L6.500 13Z" className={s.oczka} />
            </pattern>
          </defs>

          <g className={s.mur}>
            {/* dach i lukarna */}
            <path d="M30 236L92 44H628L690 236" />
            <path d="M92 44v-12h536v12M520 32V6h46v26M514 6h58" />
            <path d="M286 200V88L360 42L434 88V200M272 97L360 42L448 97" />
            <path d="M306 192V96H414V192ZM298 200H422" />
            {/* rynna i rura */}
            <path d="M20 236H700v7c0 7-5 12-12 12H32c-7 0-12-5-12-12Z" />
            <path d="M652 255v16l14 14V860M664 255v10l14 14V860M662 420h20M662 640h20" />
            {/* mur */}
            <path d="M52 255V492M52 540V860M640 255V492M640 540V860" />
            {/* piętro */}
            <path d={okno(118, 292, 136, 140)} />
            <path d={okno(466, 292, 136, 140)} />
            <path d="M108 432h156v10H108ZM456 432h156v10H456Z" />
            {/* gzyms */}
            <path d="M36 512H684V522H36ZM44 522v8H676v-8M52 530v10H668v-10" />
            {/* parter z balkonem */}
            <path d={okno(466, 590, 136, 150)} />
            <path d="M456 740h156v10H456Z" />
            <path d="M150 786V590H310V786M160 786V600H300V786M230 600V786M160 700H300" />
          </g>

          {miejsca.map(({ id }) => {
            const d = KOLCE[id];
            const r = SIATKI[id];
            return (
              <g key={id} data-jest={jest(id)} data-miejsce={id} className={s.ochrona}>
                {d && <path d={d} className={s.kolce} />}
                {r && (
                  <g className={s.siatka}>
                    <rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} fill="url(#oczka)" />
                    <rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} className={s.linka} />
                  </g>
                )}
              </g>
            );
          })}

          {/* balustrada przed siatką */}
          <g className={s.mur}>
            <path d={`M76 694H384v8H76ZM68 786H392v14H68ZM84 702v84M376 702v84${Array.from({ length: 17 }, (_, i) => `M${100 + i * 16.25} 702v84`).join("")}`} />
          </g>

          {PTAKI.map((p) => (
            <g key={`${p.id}${p.x}`} transform={`translate(${p.x} ${p.y})`} className={s.goscie}>
              <g data-jest={jest(p.id)} data-miejsce={p.id} data-lewo={p.lewo} className={s.gosc}>
                <g transform={`${p.lewo ? "scale(-1 1) translate(-60 0)" : ""} scale(0.6) translate(0 -97)`}>
                  <Stoi />
                </g>
              </g>
            </g>
          ))}

          {miejsca.map(({ id }) => {
            const [x, y, width, height] = POLA[id];
            return <rect key={id} x={x} y={y} width={width} height={height} className={s.pole} onClick={() => wybierz(id)} />;
          })}
        </svg>
        {miejsca.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={wybrane === m.id}
            onClick={() => wybierz(m.id)}
            className={s.miejsce}
            style={{ left: `${m.x}%`, top: `${m.y}%` }}
          >
            <span>{m.nazwa}</span>
          </button>
        ))}
      </div>

      <div className={s.opisy} aria-live="polite">
        {miejsca.map((m) => (
          <div key={m.id} data-wybrane={wybrane === m.id} className={s.opis}>
            <h3 className="text-[28px] leading-tight font-extrabold text-white">{m.nazwa}</h3>
            <dl className="mt-4">
              {(
                [
                  ["Co założyć", m.pasuje],
                  ["Co najpierw wyczyścić", m.najpierw],
                  ["O co zapytać wspólnotę", m.zapytaj],
                ] as const
              ).map(([tytul, tekst]) => (
                <div key={tytul} className="border-t border-white/20 py-3.5">
                  <dt className="font-semibold text-white">{tytul}</dt>
                  <dd className="mt-0.5 text-mieta-tekst [&_a]:font-semibold [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4">
                    {zeZnacznikami(tekst)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <noscript>
        <style>{`.${s.opis}{visibility:visible!important;opacity:1!important;grid-area:auto!important}`}</style>
      </noscript>
    </>
  );
}
