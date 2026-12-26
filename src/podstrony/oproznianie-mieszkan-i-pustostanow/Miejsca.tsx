"use client";

import { useState } from "react";
import { bezSierot } from "@/lib/tekst";
import s from "./style.module.css";

const miejsca = [
  ["mieszkania", "Meble, sprzęty, dywany i zawartość szafek. Możesz zostawić sobie wybrane rzeczy, a resztę wyniesiemy."],
  ["piwnice", "Uprzedź nas o wąskich schodach i niskim suficie. Duży regał trzeba czasem rozkręcić, zanim wyjdzie na górę."],
  ["strychy", "Zapytamy, czy wchodzi się tam po schodach, czy po drabinie. Od tego zależy, co da się znieść w całości."],
  ["garaże", "Rowery, regały i stoły warsztatowe. Farby, opony i akumulatory wymień osobno, bo nie są zwykłymi gabarytami."],
  ["komórki lokatorskie", "Podaj numer komórki i sprawdź, czy klucz pasuje. W długim korytarzu łatwo pomylić drzwi."],
  ["pomieszczenia gospodarcze", "Szopa, stara pralnia albo schowek pod schodami. Powiedz, jak daleko stamtąd do drogi."],
  ["pustostany", "Zapytamy, kto ma klucze i czy w środku jest światło. Upewnij się wcześniej, że nikt tam nie nocuje."],
  ["budynki przed remontem", "Wynosimy wyposażenie, zanim wejdzie ekipa: szafki, łóżka, stare sprzęty. Gruzu nie wywozimy."],
] as const;

export function Miejsca() {
  const [wybrane, setWybrane] = useState(0);

  return (
    <div className={s.zdania}>
      <h2 id="miejsca-h2" className="naglowek-sekcji">
        <span className={s.stale}>Opróżniamy </span>
        {miejsca.map(([nazwa], i) => (
          <span key={nazwa}>
            <button
              type="button"
              aria-pressed={wybrane === i}
              onClick={() => setWybrane(i)}
              onFocus={() => setWybrane(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setWybrane(i)}
              className={s.slowo}
            >
              {i === miejsca.length - 1 ? "i\u00a0" : ""}
              <span className={s.nazwa}>{nazwa}</span>
              {i === miejsca.length - 1 ? "." : i === miejsca.length - 2 ? "" : ","}
            </button>{" "}
          </span>
        ))}
      </h2>
      <div className={s.szczegoly}>
        {miejsca.map(([nazwa, tekst], i) => (
          <div key={nazwa} data-wybrane={wybrane === i} className={s.szczegol}>
            <h3 className="text-[22px] leading-tight first-letter:uppercase">{nazwa}</h3>
            <p className="mt-3 text-lg text-na-czarnym">{bezSierot(tekst)}</p>
          </div>
        ))}
      </div>
      <noscript>
        <style>{`.${s.szczegol}{grid-area:auto!important;opacity:1!important;visibility:visible!important}`}</style>
      </noscript>
    </div>
  );
}
