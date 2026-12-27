import type { CSSProperties } from "react";
import Link from "next/link";
import { Wejscie } from "@/components/klient/Wejscie";
import { Wybor } from "@/components/klient/Wybor";
import { bezSierot } from "@/lib/tekst";
import { miejsca, start, sytuacje, wSytuacjach, wybor, type Miejsce } from "./miejsca";
import { RysunekKlatki, RysunekMieszkania } from "./Rysunki";
import s from "./style.module.css";

export function Korytarz() {
  const polowa = (czesc: Miejsce["czesc"]) => (
    <div className={s.polowa} data-czesc={czesc}>
      {czesc === "klatka" ? <RysunekKlatki /> : <RysunekMieszkania />}
      {miejsca
        .filter((m) => m.czesc === czesc)
        .map((m) => (
          <button
            key={m.id}
            type="button"
            {...wybor.opcja(`miejsce:${m.id}`)}
            {...wybor.dla(wSytuacjach(m.id))}
            className={s.punkt}
            data-podpis={m.podpis}
            data-brzeg={m.brzeg}
            style={
              {
                left: `${(m.x / 720) * 100}%`,
                top: `${(m.y / 392) * 100}%`,
                ...Object.fromEntries(sytuacje.map((x) => [`--${x.id}`, Math.max(0, x.miejsca.indexOf(m.id))])),
              } as CSSProperties
            }
          >
            <span className={s.kolko} />
            <span className={s.podpis}>{m.nazwa}</span>
            <span className={`sr-only ${s.wSytuacji}`}>, dezynfekujemy w tej sytuacji</span>
          </button>
        ))}
    </div>
  );

  return (
    <Wybor start={start} data-bez-pojaw>
      <div className="wrap">
        <div role="group" aria-label="Wybierz sytuację" className={s.sytuacje}>
          {sytuacje.map((x) => (
            <button
              key={x.id}
              type="button"
              {...wybor.opcja(`sytuacja:${x.id} miejsce:${x.miejsca[0]}`)}
              className={s.sytuacja}
            >
              {x.nazwa}
            </button>
          ))}
        </div>
      </div>

      <Wejscie className={s.rysunek}>
        {polowa("klatka")}
        {polowa("mieszkanie")}
      </Wejscie>

      <div className="py-8 lg:py-12">
        <div className="wrap grid gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12 lg:gap-20" aria-live="polite">
          <div className={`${s.stos} max-md:order-2`}>
            {sytuacje.map((x) => (
              <div key={x.id} className={s.ekran} {...wybor.dla(`sytuacja:${x.id}`)}>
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
              <p key={m.id} className={`${s.ekran} text-lg`} {...wybor.dla(`miejsce:${m.id}`)}>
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
    </Wybor>
  );
}
