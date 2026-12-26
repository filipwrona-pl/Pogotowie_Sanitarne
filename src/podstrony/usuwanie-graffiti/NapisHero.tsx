"use client";

import { RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import s from "./style.module.css";

const PASY = 10;
const KADRY = [
  { id: "poziom", viewBox: "-60 20 1660 600", href: "#graf-napis", klasa: s.kadrPoziom },
  { id: "pion", viewBox: "-20 0 1120 1050", href: null, klasa: s.kadrPion },
];

function Napis({ kadr }: { kadr: (typeof KADRY)[number] }) {
  return (
    <svg viewBox={kadr.viewBox} preserveAspectRatio="xMidYMin meet" focusable="false">
      {kadr.href ? (
        <use href={kadr.href} />
      ) : (
        <>
          <use href="#graf-pion-mgla" />
          <use href="#graf-pion" />
        </>
      )}
    </svg>
  );
}

// Napis znika pasami od lewej do prawej, raz po wczytaniu i po kliknięciu. Pod nim zostaje blady ślad.
export function NapisHero() {
  const ref = useRef<HTMLDivElement>(null);
  const [powtorka, setPowtorka] = useState(0);
  const [widac, setWidac] = useState(false); // tylko przy ograniczonym ruchu

  // Na małym ekranie napis jest niżej: czekamy, aż wejdzie w kadr.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.7) return;
    el.dataset.czeka = "";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting) return;
        delete el.dataset.czeka;
        obserwator.disconnect();
      },
      { threshold: 0.45 },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.czeka;
    };
  }, []);

  const pokaz = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setWidac((w) => !w);
    else setPowtorka((p) => p + 1);
  };

  return (
    <>
      <div ref={ref} className={s.napis} data-widac={widac || undefined} aria-hidden="true">
        {KADRY.map((kadr) => (
          <div key={kadr.id} className={`${s.kadr} ${kadr.klasa}`}>
            <div className={s.slad}>
              <Napis kadr={kadr} />
            </div>
            <div key={powtorka} className={powtorka ? s.odNowa : undefined}>
              {Array.from({ length: PASY }, (_, i) => (
                <div key={i} className={s.pas} style={{ "--i": i } as CSSProperties}>
                  <Napis kadr={kadr} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button type="button" onClick={pokaz} className={s.powtorz}>
        <RotateCcw aria-hidden="true" className="size-4 shrink-0" />
        {widac ? "Schowaj napis" : "Pokaż napis jeszcze raz"}
      </button>
    </>
  );
}
