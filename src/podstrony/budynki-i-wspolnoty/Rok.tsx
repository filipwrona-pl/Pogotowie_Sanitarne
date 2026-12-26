"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { bezSierot } from "@/lib/tekst";
import { MIESIACE, PRACE } from "./terminy";
import s from "./style.module.css";

const bezZmian = () => () => {};
const biezacy = () => new Date().getMonth() + 1;
const naSerwerze = () => 12;

const PODPISY = [
  ["odsniezanie-dachow", "Śnieg i sople", s.pSnieg],
  ["czyszczenie-rynien", "Rynny", s.pRynny],
  ["zabezpieczenie-przed-ptactwem", "Gołębie", s.pGniazda],
  ["mycie-okien-nieotwieranych", "Okna klatki", s.pOkna],
  ["usuwanie-graffiti", "Graffiti", s.pNapis],
] as const;

// Suwak miesięcy steruje rysunkiem i terminami. Na start bieżący miesiąc.
export function Rok({ nazwy, naglowek, children }: { nazwy: Record<string, string>; naglowek: ReactNode; children: ReactNode }) {
  const dzis = useSyncExternalStore(bezZmian, biezacy, naSerwerze);
  const [wybrany, setWybrany] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const zegar = useRef(0);
  const m = wybrany ?? dzis;

  // Raz, gdy rysunek wchodzi na ekran, rok przesuwa się od stycznia do bieżącego miesiąca.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    const cel = biezacy();
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting) return;
        obserwator.disconnect();
        let i = 1;
        setWybrany(1);
        zegar.current = window.setInterval(() => {
          i += 1;
          if (i > cel) return window.clearInterval(zegar.current);
          setWybrany(i);
        }, 130);
      },
      { threshold: 0.45 },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      window.clearInterval(zegar.current);
    };
  }, []);

  const terminy = PRACE.map((praca) => ({ ...praca, ...praca.termin(m) }));

  return (
    <div className={`wrap ${s.rok}`}>
      <div className={s.rokNaglowek}>{naglowek}</div>

      <div ref={ref} className={s.rysunek}>
        <p aria-hidden="true" className={s.miesiac}>
          <span key={m}>{MIESIACE[m - 1]}</span>
        </p>
        <div className={s.scena} data-mies={m}>
          {children}
          {PODPISY.map(([slug, napis, klasa]) => (
            <span
              key={slug}
              aria-hidden="true"
              className={`${s.podpis} ${klasa}`}
              data-widac={terminy.find((t) => t.slug === slug)?.teraz || undefined}
            >
              {napis}
            </span>
          ))}
        </div>
        <div className={s.suwak}>
          <div aria-hidden="true" className={s.skala}>
            {MIESIACE.map((nazwa, i) => (
              <span key={nazwa} data-wybrany={i + 1 === m || undefined}>
                <span className="max-md:hidden">{nazwa.slice(0, 3).toLowerCase()}</span>
                <span className="md:hidden">{nazwa[0]}</span>
              </span>
            ))}
          </div>
          <input
            type="range"
            min={1}
            max={12}
            step={1}
            value={m}
            aria-label="Miesiąc"
            aria-valuetext={MIESIACE[m - 1]}
            onPointerDown={() => window.clearInterval(zegar.current)}
            onChange={(e) => {
              window.clearInterval(zegar.current);
              setWybrany(Number(e.target.value));
            }}
          />
        </div>
      </div>

      <ul className={s.terminy}>
        {terminy.map((t) => (
          <li key={t.slug} data-teraz={t.teraz || undefined}>
            <h3>
              <Link href={`/${t.slug}`} className="group">
                <span className="podkreslenie">{nazwy[t.slug]}</span>
              </Link>
            </h3>
            <p className={s.kiedy}>{bezSierot(t.kiedy)}</p>
            <p className={s.opis}>{bezSierot(t.opis)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
