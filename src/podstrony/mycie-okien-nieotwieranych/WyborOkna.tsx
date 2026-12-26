"use client";

import { useState, type CSSProperties } from "react";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import { Budynek, miejsceKadru, SZER } from "./Budynek";
import { okna } from "./okna";
import s from "./style.module.css";

export function WyborOkna() {
  const [id, setId] = useState(okna[0].id);
  const okno = okna.find((o) => o.id === id) ?? okna[0];

  const lista: [string, string][] = [
    ["Okno", okno.nazwa],
    ["Zdjęcie 1", okno.zdjecia[0]],
    ["Zdjęcie 2", okno.zdjecia[1]],
  ];
  const tresc = `${lista.map(([a, b]) => `${a}: ${b}`).join("\n")}\nAdres budynku: \nMój telefon: `;
  const mail = `mailto:${firma.email}?subject=${encodeURIComponent("Mycie okien z zewnątrz")}&body=${encodeURIComponent(tresc)}`;

  return (
    <div data-bez-pojaw>
      <div role="group" aria-label="Rodzaj okna" className="flex flex-wrap gap-2">
        {okna.map((o) => (
          <button key={o.id} type="button" aria-pressed={o.id === id} onClick={() => setId(o.id)} className={s.rodzaj}>
            {o.nazwa}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-12">
        <div className={s.scena}>
          <div className={s.plan} style={{ "--fx": (okno.srodek * 50) / SZER } as CSSProperties}>
            <Budynek wybrane={id} wybierz={setId} />
            {okna.map((o) =>
              o.kadry.map((k, i) => (
                <span
                  key={o.id + i}
                  aria-hidden="true"
                  className={s.podpis}
                  data-wybrane={o.id === id || undefined}
                  data-napis={k.napis}
                  style={miejsceKadru(k)}
                >
                  Zdjęcie {i + 1}
                </span>
              )),
            )}
          </div>
        </div>

        <div className="flex flex-col lg:justify-center">
          <div aria-live="polite" className="lg:min-h-[205px]">
            <h3 className="text-[28px] leading-[1.15] text-zielony-ciemny">{okno.nazwa}</h3>
            <p className="mt-3 text-lg text-tekst-2">{bezSierot(okno.dostep)}</p>
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-xl border border-linia-2 bg-karta p-6 sm:p-8 lg:mt-12 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:gap-12">
          <div className="flex flex-col items-start justify-between gap-6">
            <div>
              <h3 className="text-[28px] leading-[1.15]">{bezSierot("Lista do rozmowy z nami")}</h3>
              <p className="mt-3 text-tekst-2">
                {bezSierot("Przeczytaj ją przez telefon albo wyślij mailem i dołącz oba zdjęcia.")}
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
              <PrzyciskOdslon href={firma.telefonHref}>
                Zadzwoń: <span className="liczby">{firma.telefon}</span>
              </PrzyciskOdslon>
              <PrzyciskOdslon href={mail} wariant="obrys">
                Wyślij listę mailem
              </PrzyciskOdslon>
            </div>
          </div>
          <dl className={s.lista}>
            {lista.map(([nazwa, wartosc], i) => (
              <div key={i}>
                <dt>{bezSierot(nazwa)}</dt>
                <dd>{bezSierot(wartosc)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
