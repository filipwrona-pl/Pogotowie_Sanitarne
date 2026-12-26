"use client";

import { useState } from "react";
import { bezSierot } from "@/lib/tekst";
import s from "./style.module.css";
import { zrodla } from "./zrodla";

// Wybór źródła zapachu. Opisy leżą w jednej komórce siatki, więc wysokość sekcji się nie zmienia.
export function SkadZapach() {
  const [wybrane, setWybrane] = useState(0);
  return (
    <div data-bez-pojaw>
      <div className={`wrap ${s.zrodla}`}>
        <div role="group" aria-label="Źródło zapachu" className={s.lista}>
          {zrodla.map((z, i) => (
            <button
              key={z.nazwa}
              type="button"
              aria-pressed={i === wybrane}
              aria-controls={`zrodlo-${i}`}
              onClick={() => setWybrane(i)}
              className={s.zrodlo}
            >
              <span>{bezSierot(z.nazwa)}</span>
            </button>
          ))}
        </div>
        <div className={s.stos} aria-live="polite">
          {zrodla.map((z, i) => (
            <div key={z.nazwa} id={`zrodlo-${i}`} data-widoczny={i === wybrane} className={`${s.panel} ${s.opis}`}>
              <h3 className="sr-only">{z.nazwa}</h3>
              <div>
                <h4 className="font-semibold text-zielony-na-czarnym">Co usunąć najpierw</h4>
                <p className="mt-2 max-w-[620px] font-display text-[22px] leading-[1.25] font-extrabold tracking-[-0.02em] sm:text-[28px]">
                  {bezSierot(z.najpierw)}
                </p>
                {z.link && (
                  <a
                    href={z.link.href}
                    className="mt-2 inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-4 hover:decoration-2 sm:mt-4"
                  >
                    {z.link.napis}
                  </a>
                )}
              </div>
              <div className="grid gap-5 text-mieta-tekst sm:grid-cols-2 sm:gap-8">
                <div>
                  <h4 className="font-semibold text-white">Gdzie siedzi zapach</h4>
                  <p className="mt-1">{bezSierot(z.gdzie)}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Kiedy pomaga ozonowanie</h4>
                  <p className="mt-1">{bezSierot(z.ozon)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
