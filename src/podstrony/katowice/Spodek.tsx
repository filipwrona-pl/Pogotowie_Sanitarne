"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { bezSierot } from "@/lib/tekst";
import * as g from "./geometria";
import styl from "./style.module.css";
import { czesci, type Czesc } from "./tresc";

const OBWOD = ["polnoc", "wschod", "poludnie", "zachod"] as const;

// Rysunek Spodka z wyborem części miasta. Kopuła oznacza śródmieście, ćwiartki obwodu cztery strony świata.
export function Spodek() {
  const ref = useRef<HTMLDivElement>(null);
  const [wybrana, setWybrana] = useState<Czesc>("srodmiescie");
  const [wskazana, setWskazana] = useState<Czesc | null>(null);
  const swieci = wskazana ?? wybrana;

  // Światła zapalają się raz, gdy rysunek wchodzi na ekran. Bez skryptu i przy ograniczonym ruchu już się palą.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.swiatla = "czeka";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        el.dataset.swiatla = "graj";
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.swiatla;
    };
  }, []);

  const obsluga = (id: Czesc) => ({
    onClick: () => setWybrana(id),
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setWskazana(id),
    onPointerLeave: () => setWskazana(null),
  });

  return (
    <div data-bez-pojaw>
      <div ref={ref} className={styl.scena}>
        <svg viewBox={`0 0 ${g.SZER} ${g.WYS}`} className={styl.rysunek} role="img" aria-label="Rysunek katowickiego Spodka">
          <g className={styl.bryla}>
            <path d={g.TARAS} className={styl.gruba} />
            <path d={g.TARAS_LINIE + g.SLUPY} className={styl.cienka} />
            <path d={g.HOL} className={styl.srednia} />
            <path d={g.HOL_LINIE} className={styl.cienka} />
            <path d={g.SZYBY} className={styl.drobna} />
            <path d={g.MISA} className={styl.srednia} />
            <path d={g.LUSKI[0]} className={styl.drobna} />
            <path d={g.LUSKI[1]} className={styl.drobna} />
            <path d={g.OKAP} className={styl.gruba} />
            <path d={g.MISA_GORA + g.ZEBRA} className={styl.cienka} />
            <path d={g.KRAWEDZ} className={styl.srednia} />
          </g>
          {OBWOD.map((id) => (
            <path key={id} d={g.WYCINKI[id]} className={styl.wycinek} data-swieci={swieci === id || undefined} {...obsluga(id)} />
          ))}
          <g className={styl.linie}>
            <path d={g.PAS} className={styl.srednia} />
            <path d={g.LINY[0]} className={styl.drobna} />
            <path d={g.LINY[1]} className={`${styl.drobna} ${styl.odTabletu}`} />
          </g>
          <g className={styl.swiatla}>
            {g.SWIATLA.map((s) => (
              <path key={s.i} d={s.d} data-swieci={swieci === s.czesc || undefined} style={{ "--i": s.i } as CSSProperties} />
            ))}
          </g>
          <g className={styl.kopula} data-swieci={swieci === "srodmiescie" || undefined} {...obsluga("srodmiescie")}>
            <path d={g.KOPULA_ZARYS} className={styl.gruba} />
            <path d={g.KOPULA_ZEBRA} className={styl.cienka} />
            <path d={g.KOPULA_OKNA} className={styl.srednia} />
          </g>
        </svg>
        {czesci.map((c) => (
          <button
            key={c.id}
            type="button"
            data-czesc={c.id}
            aria-pressed={wybrana === c.id}
            aria-controls="czesc-miasta"
            className={styl.przycisk}
            {...obsluga(c.id)}
          >
            <span>{c.nazwa}</span>
          </button>
        ))}
      </div>

      <noscript>
        <style>{`#czesc-miasta{display:block!important}#czesc-miasta>div{visibility:visible!important;opacity:1!important;margin-bottom:40px}`}</style>
      </noscript>
      <div id="czesc-miasta" aria-live="polite" className="wrap grid grid-cols-[minmax(0,1fr)] pt-8 lg:pt-28">
        {czesci.map((c) => (
          <div
            key={c.id}
            data-wybrana={wybrana === c.id || undefined}
            className={`${styl.panel} grid content-start gap-6 lg:grid-cols-2 lg:gap-16`}
          >
            <h3 className="text-[22px] leading-[1.2] sm:text-[28px] lg:text-[36px] lg:leading-[1.15]">
              {c.dzielnice.map((d, i, a) => (
                <Fragment key={d}>
                  {d.split(" ").map((slowo, j, w) => (
                    <Fragment key={slowo}>
                      <span className="whitespace-nowrap">
                        {slowo}
                        {j === w.length - 1 && i < a.length - 1 ? "," : ""}
                      </span>{" "}
                    </Fragment>
                  ))}
                </Fragment>
              ))}
            </h3>
            <ul>
              {c.sprawy.map(([sytuacja, usluga, slug]) => (
                <li key={sytuacja} className="border-t border-white/20 pt-4 pb-2">
                  <p className="text-lg leading-snug text-mieta-tekst">{bezSierot(sytuacja)}</p>
                  <a href={`/${slug}`} className="group inline-flex min-h-11 items-center text-lg font-semibold">
                    <span className="underline decoration-1 underline-offset-4 group-hover:decoration-2">{usluga}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
