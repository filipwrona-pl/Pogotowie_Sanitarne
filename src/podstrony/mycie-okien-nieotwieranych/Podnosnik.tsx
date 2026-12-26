"use client";

import { useEffect, useRef } from "react";
import { bezSierot } from "@/lib/tekst";
import s from "./style.module.css";

// Podnośnik z dwoma ramionami równej długości: kosz jedzie wtedy pionowo, a jego wysokość
// zależy od jednego kąta (--a w style.module.css).
const RAMIE = 300;

const PRACE = [
  { nazwa: "Rynny", opis: "Wybieramy liście i udrażniamy rury.", href: "/czyszczenie-rynien" },
  { nazwa: "Gołębie", opis: "Czyścimy gzymsy, montujemy siatki i kolce.", href: "/zabezpieczenie-przed-ptactwem" },
  { nazwa: "Okna", opis: "Myjemy szyby, których nie da się otworzyć." },
  { nazwa: "Graffiti", opis: "Usuwamy napisy z elewacji.", href: "/usuwanie-graffiti" },
];

export function Podnosnik() {
  const ref = useRef<HTMLDivElement>(null);

  // Kosz podjeżdża do okien raz, gdy sekcja wchodzi na ekran.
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
      { rootMargin: "0px 0px -40% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.czeka;
    };
  }, []);

  return (
    <div ref={ref} data-bez-pojaw className={s.prace}>
      <svg viewBox="0 0 480 560" fill="none" aria-hidden="true" className={s.podnosnik}>
        {/* auto */}
        <g stroke="#fff" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M66 494V464Q66 458 70 453L86 430Q90 424 98 424H140V494" fill="#0d100e" />
          <path d="M81 458L95 436H126V458Z" />
          <path d="M66 494H400V482H140" fill="#0d100e" />
          <path d="M66 494V524H400V494" fill="#0d100e" />
          <path d="M296 482L312 440H348L364 482" fill="#0d100e" />
          <path d="M180 524V545M168 545H192M380 524V545M368 545H392" />
        </g>
        {[110, 330].map((cx) => (
          <g key={cx} stroke="#fff" strokeWidth="2.5">
            <circle cx={cx} cy="524" r="22" fill="#0d100e" />
            <circle cx={cx} cy="524" r="9" />
          </g>
        ))}
        {/* ramiona i kosz */}
        <g transform="translate(330 440)">
          <g className={s.dolne}>
            <rect x="-9" y="-9" width={RAMIE + 18} height="18" rx="9" fill="#0d100e" stroke="#fff" strokeWidth="2.5" />
            <g transform={`translate(${RAMIE} 0)`}>
              <g className={s.gorne}>
                <rect x="-7" y="-7" width={RAMIE + 14} height="14" rx="7" fill="#0d100e" stroke="#fff" strokeWidth="2.5" />
                <circle r="4" fill="#fff" />
                <g transform={`translate(${RAMIE} 0)`}>
                  <g className={s.kosz}>
                    <g transform="translate(62 0)" fill="#fff">
                      <circle cx="1" cy="-86" r="8" />
                      <path d="M-10-70Q0-77 10-70L36-86Q41-87 40-81L14-58L10-6H-10Z" />
                    </g>
                    <path d="M12 0H112V-14H12ZM18-14V-48M106-14V-48M12-48H112M12-31H112" stroke="#3dcb6e" strokeWidth="4" />
                  </g>
                </g>
              </g>
            </g>
            <circle r="5" fill="#fff" />
          </g>
        </g>
      </svg>
      <ul className={s.pietra2}>
        {PRACE.map((p) => (
          <li key={p.nazwa}>
            {p.href ? (
              <a href={p.href}>
                <span className={s.slowo}>{p.nazwa}</span>
                <span className={s.opisPracy}>{bezSierot(p.opis)}</span>
              </a>
            ) : (
              <div>
                <span className={s.slowo}>{p.nazwa}</span>
                <span className={s.opisPracy}>{bezSierot(p.opis)}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
