"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { Domy } from "./Domy";
import { GRAN, SZER, TYL, WYS, y, ZBOCZA } from "./gran";
import { miejscowosci } from "./miejscowosci";
import s from "./style.module.css";

const SZCZYTY = [
  { nazwa: "Długi Giewont", m: 1867, x: 622 },
  { nazwa: "Wielki Giewont", m: 1895, x: 758, glowny: true },
  { nazwa: "Mały Giewont", m: 1728, x: 962 },
];
const KRZYZ = { x: 758, y: y(1895) };

const PIERWSZY = 14.5;
const KROK = 9.6;
const punkty = miejscowosci.map((p, i) => ({ x: ((PIERWSZY + i * KROK) / 100) * SZER, y: y(p.m) }));
// Szlak: łagodna linia przez wszystkie miejscowości, bez cofania się w pionie.
const SZLAK = punkty
  .map((p, i) => {
    if (!i) return `M0 ${y(456).toFixed(1)}C70 ${y(456).toFixed(1)} 130 ${(p.y + 6).toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    const o = punkty[i - 1];
    const w = (p.x - o.x) * 0.45;
    return `C${(o.x + w).toFixed(1)} ${o.y.toFixed(1)} ${(p.x - w).toFixed(1)} ${p.y.toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  })
  .join("");

// W dokumencie od najwyższej, tak jak czyta się listę na telefonie.
const odNajwyzszej = miejscowosci.map((p, i) => ({ ...p, i })).reverse();

const doDolu = (d: string) => `${d}V${WYS}H0Z`;
const procent = (v: number, z: number) => `${((v / z) * 100).toFixed(2)}%`;

export function Podhale({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const czekanie = useRef<number>(undefined);
  const [wybrana, setWybrana] = useState(miejscowosci.findIndex((p) => p.nazwa === "Zakopane"));

  // Grań rysuje się raz, gdy panorama wchodzi na ekran. Bez skryptu i przy ograniczonym ruchu po prostu jest.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.gran = "czeka";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        el.dataset.gran = "graj";
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.gran;
    };
  }, []);

  useEffect(() => () => window.clearTimeout(czekanie.current), []);

  const poziom = procent(y(miejscowosci[wybrana].m), WYS);

  return (
    <div className={s.podhale} data-bez-pojaw>
      <div className="wrap pt-14 sm:pt-20 lg:pt-24">{children}</div>
      <div ref={ref} className={s.widok}>
        <div className={s.scena}>
          <svg
            viewBox={`0 0 ${SZER} ${WYS}`}
            fill="none"
            role="img"
            aria-label="Rysunek grani Giewontu widzianej z Zakopanego, przed nią niższe grzbiety i domy z dachami w stylu zakopiańskim"
          >
            <path className={s.tyl} d={TYL} />
            <g className={s.gran}>
              <path className={s.masyw} d={doDolu(GRAN)} />
              <path className={s.linia} d={GRAN} />
            </g>
            <path className={s.krzyz} d={`M${KRZYZ.x} ${KRZYZ.y + 1}v-22m-6 7h12`} />
            <g className={s.zbocza}>
              {ZBOCZA.map((d, i) => (
                <g key={i} style={{ "--i": i } as CSSProperties}>
                  <path className={s.masyw} d={doDolu(d)} />
                  <path d={d} />
                </g>
              ))}
            </g>
          </svg>
          {SZCZYTY.map((p) => (
            <span
              key={p.nazwa}
              className={`${s.szczyt} ${p.glowny ? s.glowny : ""}`}
              style={{ left: procent(p.x, SZER), top: procent(y(p.m), WYS) }}
            >
              {p.nazwa} <span className="liczby">{p.m} m</span>
            </span>
          ))}
        </div>
        <div aria-hidden="true" className={s.poziom} style={{ transform: `translateY(${poziom})`, "--x": `${PIERWSZY + wybrana * KROK}%` } as CSSProperties}>
          <span className={`liczby ${s.poziomNapis}`}>{miejscowosci[wybrana].m} m n.p.m.</span>
        </div>
        <div className={s.scena}>
          <svg viewBox={`0 0 ${SZER} ${WYS}`} fill="none" aria-hidden="true">
            <path className={s.szlak} d={SZLAK} />
            <g className={s.domy} transform={`translate(0 ${WYS})`}>
              <Domy />
            </g>
          </svg>
        </div>
      </div>
      <ul className={`wrap ${s.lista}`}>
        {odNajwyzszej.map(({ i, ...p }) => (
          <li key={p.nazwa} className={s.miejsce} data-wybrana={i === wybrana || undefined}>
            <button
              type="button"
              aria-pressed={i === wybrana}
              aria-controls={`miejsce-${i}`}
              className={s.przycisk}
              style={{ "--x": `${PIERWSZY + i * KROK}%`, "--y": procent(y(p.m), WYS) } as CSSProperties}
              onClick={() => setWybrana(i)}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                czekanie.current = window.setTimeout(() => setWybrana(i), 110);
              }}
              onPointerLeave={() => window.clearTimeout(czekanie.current)}
            >
              <span className={s.nazwa}>{p.nazwa}</span>
              <span className={`liczby ${s.metry}`}>{p.m} m</span>
            </button>
            <div id={`miejsce-${i}`} className={s.sprawa}>
              <div className={`wrap ${s.sprawaUklad}`}>
                <h3 className={s.sprawaNazwa}>
                  {p.nazwa}
                  <span className="liczby">{p.m} m n.p.m.</span>
                </h3>
                <p>{zeZnacznikami(p.tekst)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
