"use client";

import { useEffect, useRef, type CSSProperties } from "react";

// Radiostacja w Gliwicach i fale z jej szczytu (.radiostacja w globals.css).
// Wieża ma prawdziwe proporcje: 111 m wysokości, podstawa 20 m, szczyt 2,5 m, platformy na 40, 55, 80 i 110 m.
const SZER = 640;
const WYS = 860;
const SKALA = 6.2; // px na metr
const SZCZYT = { x: 320, y: 236 };
const PLATFORMY = [40, 55.3, 80, 109.7];
// Poziome belki; im wyżej, tym gęściej.
const POZIOMY = [0, 11, 21, 31, 40, 48, 55.3, 62, 68.5, 74.5, 80, 85.5, 90.5, 95.5, 100, 104, 107, 109.7];

const n = (v: number) => v.toFixed(1);
const y = (h: number) => SZCZYT.y + (111 - h) * SKALA;
// Połowa szerokości na danej wysokości: nogi lekko się wyginają. 1,25: wieża stoi rogiem do patrzącego.
const pol = (h: number) => (1.27 + 8.73 * (1 - h / 111) ** 1.25) * 1.25 * SKALA;
const lewa = (h: number) => SZCZYT.x - pol(h);
const prawa = (h: number) => SZCZYT.x + pol(h);
const rog = (h: number) => SZCZYT.x + pol(h) * 0.24;

const linia = (f: (h: number) => number) => POZIOMY.map((h, i) => `${i ? "L" : "M"}${n(f(h))} ${n(y(h))}`).join("");
const NOGI = linia(lewa) + linia(rog) + linia(prawa);
const KRATA = POZIOMY.slice(1)
  .map((g, i) => {
    const d = POZIOMY[i];
    const sciana = (a: (h: number) => number, b: (h: number) => number) =>
      `M${n(a(d))} ${n(y(d))}L${n(b(g))} ${n(y(g))}M${n(b(d))} ${n(y(d))}L${n(a(g))} ${n(y(g))}`;
    return `${sciana(lewa, rog)}${sciana(rog, prawa)}M${n(lewa(g))} ${n(y(g))}H${n(prawa(g))}`;
  })
  .join("");
const PODESTY = PLATFORMY.map((h) => `M${n(lewa(h) - 5)} ${n(y(h))}H${n(prawa(h) + 5)}`).join("");

const KREGI = [80, 160, 240, 318];

// Kąt od północy, zgodnie z ruchem wskazówek zegara: kierunki są przybliżone, odległości umowne.
const MIEJSCA: { nazwa: string; krag: number; kat: number; miasto?: true }[] = [
  { nazwa: "Łabędy", krag: 1, kat: -68 },
  { nazwa: "Żerniki", krag: 1, kat: 38 },
  { nazwa: "Pyskowice", krag: 2, kat: -26, miasto: true },
  { nazwa: "Zabrze", krag: 2, kat: 96, miasto: true },
  { nazwa: "Bytom", krag: 2, kat: 70, miasto: true },
];

export function Radiostacja() {
  const ref = useRef<HTMLDivElement>(null);

  // Fale rozchodzą się raz, gdy wieża wchodzi na ekran. Bez skryptu i przy ograniczonym ruchu po prostu są.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.fale = "czeka";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        el.dataset.fale = "graj";
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.fale;
    };
  }, []);

  return (
    <div ref={ref} data-bez-pojaw className="radiostacja" role="img" aria-label="Rysunek drewnianej wieży radiostacji w Gliwicach">
      <svg viewBox={`0 0 ${SZER} ${WYS}`} fill="none" aria-hidden="true">
        <g className="radiostacja-fale">
          {KREGI.map((r, i) => (
            <circle key={r} cx={SZCZYT.x} cy={SZCZYT.y} r={r} style={{ "--i": i } as CSSProperties} />
          ))}
        </g>
        <path d={KRATA} strokeWidth="1.1" opacity="0.6" />
        <path d={NOGI} strokeWidth="2.4" strokeLinejoin="round" />
        <path d={PODESTY} strokeWidth="4" />
        <path d={`M${SZCZYT.x} ${n(y(109.7))}V${SZCZYT.y - 34}`} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      {MIEJSCA.map((m) => {
        const k = (m.kat * Math.PI) / 180;
        return (
          <span
            key={m.nazwa}
            aria-hidden="true"
            className={`radiostacja-nazwa ${m.miasto ? "radiostacja-miasto" : ""}`}
            style={
              {
                left: `${n(((SZCZYT.x + KREGI[m.krag] * Math.sin(k)) / SZER) * 100)}%`,
                top: `${n(((SZCZYT.y - KREGI[m.krag] * Math.cos(k)) / WYS) * 100)}%`,
                "--i": m.krag,
              } as CSSProperties
            }
          >
            {m.nazwa}
          </span>
        );
      })}
    </div>
  );
}
