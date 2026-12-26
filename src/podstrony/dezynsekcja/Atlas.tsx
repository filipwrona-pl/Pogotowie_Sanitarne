"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { bezSierot } from "@/lib/tekst";
import { owady } from "./gatunki";
import { Podzialka } from "./Podzialka";
import s from "./style.module.css";

// Atlas sześciu owadów. Na komputerze pasy: wybrany rozsuwa się w planszę, reszta zostaje wąska.
// Na telefonie i tablecie jedna plansza i rząd przycisków pod rysunkiem.
export function Atlas() {
  // Na start prusak: pluskwa jest już na pierwszym ekranie.
  const [aktywny, setAktywny] = useState(1);

  return (
    <div className={s.atlas} data-bez-pojaw>
      <div role="group" aria-label="Wybierz owada" className={s.wybor}>
        {owady.map((o, i) => (
          <button key={o.klucz} type="button" aria-pressed={i === aktywny} onClick={() => setAktywny(i)} className={s.wyborPrzycisk}>
            {o.nazwa}
          </button>
        ))}
      </div>

      {owady.map((o, i) => {
        const jest = i === aktywny;
        return (
          <article
            key={o.klucz}
            aria-label={o.nazwa}
            data-jest={jest || undefined}
            className={s.plansza}
            style={{ "--i": i, "--przesun": i > aktywny ? 1 : 0 } as CSSProperties}
          >
            <div className={s.rysunek}>
              <Image src={o.duzy} alt={o.alt} loading={i ? "lazy" : "eager"} className={s.duzy} />
            </div>

            <div className={s.opis} inert={!jest} aria-hidden={!jest}>
              <div className={s.naglowekOpisu}>
                <div>
                  <h3 className="text-[36px] leading-none xl:text-[44px]">{o.nazwa}</h3>
                  <p lang="la" className="mt-2 text-tekst-2">
                    {o.lacina}
                  </p>
                </div>
                <div className={s.wielkosc}>
                  <p className="liczby text-[22px] leading-none font-semibold whitespace-nowrap">
                    <span className="sr-only">Długość ciała: </span>
                    {o.rozmiar}
                  </p>
                  <Podzialka owad={o} dlugosc={30} />
                </div>
              </div>
              <dl className={s.cechy}>
                {[
                  ["Gdzie szukać", o.gdzie],
                  ["Po czym poznać", o.poCzym],
                  ["Czego nie robić", o.nieRob],
                ].map(([t, d]) => (
                  <div key={t}>
                    <dt className="font-semibold text-zielony-ciemny">{t}</dt>
                    <dd>{bezSierot(d)}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <button type="button" aria-pressed={jest} onClick={() => setAktywny(i)} className={s.pas}>
              <Image src={o.maly} alt="" loading="eager" className={s.maly} />
              <span className={s.nazwaPasa}>{o.nazwa}</span>
            </button>
          </article>
        );
      })}
    </div>
  );
}
