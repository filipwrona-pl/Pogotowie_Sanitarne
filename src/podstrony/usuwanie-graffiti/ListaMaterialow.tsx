"use client";

import { ArrowRight } from "lucide-react";
import { useState, type ReactNode } from "react";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import { materialy } from "./opisy";
import s from "./style.module.css";

const PUNKTY = [
  ["oczekuj", "Czego się spodziewać"],
  ["nieRob", "Czego nie robić"],
  ["zdjecie", "Co sfotografować"],
] as const;

// Lista nazw i ściana, która zmienia materiał. Nowa ściana odsłania się od dołu na poprzedniej.
export function ListaMaterialow({ rysunki }: { rysunki: Record<string, { sciana: ReactNode; przekroj: ReactNode }> }) {
  const [wybrany, setWybrany] = useState(0);
  const [poprzedni, setPoprzedni] = useState<number | null>(null);

  const wybierz = (i: number) => {
    if (i === wybrany) return;
    setPoprzedni(wybrany);
    setWybrany(i);
  };
  const stan = (i: number) => (i === wybrany ? (poprzedni === null ? "jest" : "wchodzi") : i === poprzedni ? "pod" : undefined);

  return (
    <div data-bez-pojaw className={s.materialy}>
      <noscript>
        <style>{`[data-material][hidden]{display:block!important}`}</style>
      </noscript>
      <ul className={s.nazwy}>
        {materialy.map((m, i) => (
          <li key={m.id}>
            <button type="button" aria-pressed={i === wybrany} onClick={() => wybierz(i)} className={s.nazwa}>
              <ArrowRight aria-hidden="true" className={s.nazwaStrzalka} />
              <span className={s.nazwaTekst}>{m.nazwa}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className={s.probka}>
        <div className={s.sciana} role="img" aria-label={`Napis sprayem na materiale: ${materialy[wybrany].nazwa.toLowerCase()}`}>
          {materialy.map((m, i) => (
            <div key={m.id} data-stan={stan(i)} className={s.warstwa}>
              {rysunki[m.id].sciana}
            </div>
          ))}
        </div>
        <p className={s.przekrojOpis}>
          <span className="text-na-czarnym">Przekrój</span>
          <span className="font-semibold">{materialy[wybrany].przekroj}</span>
        </p>
        <div className={s.przekroj} aria-hidden="true">
          {materialy.map((m, i) => (
            <div key={m.id} data-stan={stan(i)} className={s.warstwa}>
              {rysunki[m.id].przekroj}
            </div>
          ))}
        </div>
      </div>

      <div className={s.opisy}>
        <div aria-live="polite">
          {materialy.map((m, i) => (
            <div key={m.id} data-material hidden={i !== wybrany} className={s.opis}>
              <h3 className="sr-only">{m.nazwa}</h3>
              <dl>
                {PUNKTY.map(([klucz, etykieta]) => (
                  <div key={klucz}>
                    <dt>{etykieta}</dt>
                    <dd>{bezSierot(m[klucz])}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <PrzyciskOdslon href={firma.telefonHref} className={s.zadzwon}>
          Zadzwoń: <span className="liczby">{firma.telefon}</span>
        </PrzyciskOdslon>
      </div>
    </div>
  );
}
