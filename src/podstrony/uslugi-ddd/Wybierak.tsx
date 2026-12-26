"use client";

import { useEffect, useRef, useState } from "react";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import { slowa, sprawy } from "./sprawy";
import s from "./style.module.css";

// Trzy słowa są zawsze w HTML. Wybrana sprawa podświetla te, których dotyczy, a resztę przygasza.
export function Wybierak() {
  const ref = useRef<HTMLUListElement>(null);
  const [wybrana, ustaw] = useState<number | null>(null);

  // Wyróżnione litery wskakują raz, gdy słowa pojawią się na ekranie.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.75) return;
    el.dataset.wejscie = "czeka";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        el.dataset.wejscie = "graj";
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.wejscie;
    };
  }, []);

  return (
    <div data-bez-pojaw className={s.wybierak}>
      <ul ref={ref} className={s.slowa}>
        {slowa.map((x) => (
          <li
            key={x.slug}
            className={s.slowo}
            data-stan={wybrana === null ? undefined : sprawy[wybrana].slowa.includes(x.slug) ? "pasuje" : "gasnie"}
          >
            <h3>
              <a href={`/${x.slug}`}>
                {x.czesci[0]}
                <span className={s.klucz}>
                  <span>{x.czesci[1]}</span>
                </span>
                {x.czesci[2]}
              </a>
            </h3>
            <p>
              <strong>{x.naCo}</strong>
              <span>{x.skojarzenie}</span>
            </p>
          </li>
        ))}
      </ul>

      <div className={s.panel}>
        <p id="sprawy" className="font-display text-[22px] leading-tight font-extrabold tracking-[-0.01em]">
          Co się u&nbsp;Ciebie dzieje?
        </p>
        {/* Wszystkie odpowiedzi leżą w jednej komórce, więc wysokość się nie zmienia */}
        <div aria-live="polite" className={`${s.odpowiedzi} ${s.linki}`}>
          <p data-widac={wybrana === null}>Wybierz sprawę z listy. Podświetlimy pasującą usługę, a w tym miejscu napiszemy, od czego zacząć.</p>
          {sprawy.map((x, i) => (
            <p key={x.nazwa} data-widac={wybrana === i}>
              {zeZnacznikami(x.odpowiedz)}
            </p>
          ))}
        </div>
        <div role="group" aria-labelledby="sprawy" className={s.sprawy}>
          {sprawy.map((x, i) => (
            <button key={x.nazwa} type="button" aria-pressed={wybrana === i} onClick={() => ustaw(wybrana === i ? null : i)}>
              {bezSierot(x.nazwa)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
