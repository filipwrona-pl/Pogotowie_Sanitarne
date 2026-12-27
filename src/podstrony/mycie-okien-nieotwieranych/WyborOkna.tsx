import type { CSSProperties } from "react";
import { Wybor } from "@/components/klient/Wybor";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import { Budynek, miejsceKadru, SZER } from "./Budynek";
import { okna, wybor, type RodzajOkna } from "./okna";
import s from "./style.module.css";

const lista = (o: RodzajOkna): [string, string][] => [
  ["Okno", o.nazwa],
  ["Zdjęcie 1", o.zdjecia[0]],
  ["Zdjęcie 2", o.zdjecia[1]],
];

const mail = (o: RodzajOkna) => {
  const pola = lista(o).map(([a, b]) => `${a}: ${b}`);
  const tresc = `${pola.join("\n")}\nAdres budynku: \nMój telefon: `;
  return `mailto:${firma.email}?subject=${encodeURIComponent("Mycie okien z zewnątrz")}&body=${encodeURIComponent(tresc)}`;
};

const srodki = Object.fromEntries(okna.map((o) => [`--${o.id}`, (o.srodek * 50) / SZER])) as CSSProperties;

export function WyborOkna() {
  return (
    <Wybor start={okna[0].id} data-bez-pojaw>
      <div role="group" aria-label="Rodzaj okna" className="flex flex-wrap gap-2">
        {okna.map((o) => (
          <button key={o.id} type="button" {...wybor.opcja(o.id)} className={s.rodzaj}>
            {o.nazwa}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-12">
        <div className={s.scena}>
          <div className={s.plan} style={srodki}>
            <Budynek />
            {okna.map((o) =>
              o.kadry.map((k, i) => (
                <span
                  key={o.id + i}
                  aria-hidden="true"
                  className={s.podpis}
                  {...wybor.dla(o.id)}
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
            {okna.map((o) => (
              <div key={o.id} {...wybor.dla(o.id)} className="tylko-wybrane">
                <h3 className="text-[28px] leading-[1.15] text-zielony-ciemny">{o.nazwa}</h3>
                <p className="mt-3 text-lg text-tekst-2">{bezSierot(o.dostep)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-xl border sm:mt-10 border-linia-2 bg-karta p-5 sm:p-8 lg:mt-12 lg:p-10">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:gap-12">
          <div className="flex flex-col items-start justify-between gap-6">
            <div>
              <h3 className="text-[28px] leading-[1.15]">{bezSierot("Lista do rozmowy z nami")}</h3>
              <p className="mt-3 text-tekst-2">
                {bezSierot("Przeczytaj ją przez telefon albo wyślij mailem i dołącz oba zdjęcia.")}
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
              <PrzyciskOdslon href={firma.telefonHref} className="max-sm:hidden!">
                Zadzwoń: <span className="liczby">{firma.telefon}</span>
              </PrzyciskOdslon>
              {okna.map((o) => (
                <div key={o.id} {...wybor.dla(o.id)} className="tylko-wybrane grid">
                  <PrzyciskOdslon href={mail(o)} wariant="obrys">
                    Wyślij listę mailem
                  </PrzyciskOdslon>
                </div>
              ))}
            </div>
          </div>
          {okna.map((o) => (
            <dl key={o.id} {...wybor.dla(o.id)} className={`${s.lista} tylko-wybrane`}>
              {lista(o).map(([nazwa, wartosc]) => (
                <div key={nazwa}>
                  <dt>{bezSierot(nazwa)}</dt>
                  <dd>{bezSierot(wartosc)}</dd>
                </div>
              ))}
            </dl>
          ))}
        </div>
      </div>
    </Wybor>
  );
}
