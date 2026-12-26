"use client";

import { useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { bezSierot } from "@/lib/tekst";
import { miejsca, sytuacje, type Miejsce } from "./miejsca";
import { RysunekKlatki, RysunekMieszkania } from "./Rysunki";
import s from "./style.module.css";
import { useWejscie } from "./uzyjWejscia";

export function Korytarz() {
  const [sytuacja, setSytuacja] = useState(sytuacje[0]);
  const [miejsce, setMiejsce] = useState(sytuacje[0].miejsca[0]);
  const ref = useRef<HTMLDivElement>(null);
  useWejscie(ref);

  const zapalone = (id: string) => sytuacja.miejsca.includes(id);

  const polowa = (czesc: Miejsce["czesc"]) => (
    <div className={s.polowa} data-czesc={czesc}>
      {czesc === "klatka" ? <RysunekKlatki zapalone={zapalone} /> : <RysunekMieszkania zapalone={zapalone} />}
      {miejsca
        .filter((m) => m.czesc === czesc)
        .map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={miejsce === m.id}
            aria-label={`${m.nazwa}${zapalone(m.id) ? ", dezynfekujemy w tej sytuacji" : ""}`}
            onClick={() => setMiejsce(m.id)}
            className={s.punkt}
            data-on={zapalone(m.id) || undefined}
            data-podpis={m.podpis}
            data-brzeg={m.brzeg}
            style={
              {
                left: `${(m.x / 720) * 100}%`,
                top: `${(m.y / 392) * 100}%`,
                "--i": Math.max(0, sytuacja.miejsca.indexOf(m.id)),
              } as CSSProperties
            }
          >
            <span className={s.kolko} />
            <span className={s.podpis}>{m.nazwa}</span>
          </button>
        ))}
    </div>
  );

  return (
    <div data-bez-pojaw>
      <div className="wrap">
        <div role="group" aria-label="Wybierz sytuację" className={s.sytuacje}>
          {sytuacje.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={x.id === sytuacja.id}
              onClick={() => {
                setSytuacja(x);
                setMiejsce(x.miejsca[0]);
              }}
              className={s.sytuacja}
            >
              {x.nazwa}
            </button>
          ))}
        </div>
      </div>

      <div ref={ref} className={s.rysunek}>
        {polowa("klatka")}
        {polowa("mieszkanie")}
      </div>

      <div className="bg-mieta-tlo py-8 lg:py-12">
        <div className="wrap grid gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12 lg:gap-20" aria-live="polite">
          <div className={`${s.stos} max-md:order-2`}>
            {sytuacje.map((x) => (
              <div key={x.id} className={s.ekran} data-widac={x.id === sytuacja.id || undefined}>
                <h3 className="text-[22px] leading-tight lg:text-[28px]">{bezSierot(x.start)}</h3>
                <p className="mt-3 max-w-[600px] text-lg text-tekst-2">{bezSierot(x.tekst)}</p>
                {x.link ? (
                  <Link
                    href={x.link.href}
                    className="mt-1 inline-flex min-h-11 items-center text-lg font-semibold text-zielony-ciemny underline decoration-1 underline-offset-4 hover:decoration-2"
                  >
                    {x.link.nazwa}
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
          <div className={`${s.stos} max-md:border-b max-md:border-linia-2 max-md:pb-6 md:border-l md:border-linia-2 md:pl-8 lg:pl-12`}>
            {miejsca.map((m) => (
              <p key={m.id} className={`${s.ekran} text-lg`} data-widac={m.id === miejsce || undefined}>
                <strong className="block font-display text-[22px] leading-tight font-extrabold tracking-tight text-zielony-ciemny">
                  {m.nazwa}
                </strong>
                <span className="mt-2 block">{bezSierot(m.opis)}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
      <noscript>
        <style>{`.${s.stos}>.${s.ekran}{grid-area:auto;visibility:visible;opacity:1;margin-bottom:20px}`}</style>
      </noscript>
    </div>
  );
}
