import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Wybor } from "@/components/klient/Wybor";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import { naStart } from "@/lib/wybor";
import { materialy } from "./opisy";
import s from "./style.module.css";

const PUNKTY = [
  ["oczekuj", "Czego się spodziewać"],
  ["nieRob", "Czego nie robić"],
  ["zdjecie", "Co sfotografować"],
] as const;

const wybor = naStart(materialy[0].id);
const opis = (nazwa: string) => `Napis sprayem na materiale: ${nazwa.toLowerCase()}`;

// Lista nazw i ściana, która zmienia materiał. Nowa ściana odsłania się od dołu na poprzedniej.
export function ListaMaterialow({ rysunki }: { rysunki: Record<string, { sciana: ReactNode; przekroj: ReactNode }> }) {
  return (
    <Wybor start={materialy[0].id} data-bez-pojaw className={s.materialy}>
      <noscript>
        <style>{`[data-material]{display:block!important}`}</style>
      </noscript>
      <ul className={s.nazwy}>
        {materialy.map((m) => (
          <li key={m.id}>
            <button type="button" {...wybor.opcja(m.id)} data-opis={opis(m.nazwa)} className={s.nazwa}>
              <ArrowRight aria-hidden="true" className={s.nazwaStrzalka} />
              <span className={s.nazwaTekst}>{m.nazwa}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className={s.probka}>
        <div className={s.sciana} role="img" aria-label={opis(materialy[0].nazwa)} data-opisany>
          {materialy.map((m) => (
            <div key={m.id} {...wybor.dla(m.id)} className={s.warstwa}>
              {rysunki[m.id].sciana}
            </div>
          ))}
        </div>
        <p className={s.przekrojOpis}>
          <span className="text-na-czarnym">Przekrój</span>
          {materialy.map((m) => (
            <span key={m.id} {...wybor.dla(m.id)} className="tylko-wybrane font-semibold">
              {m.przekroj}
            </span>
          ))}
        </p>
        <div className={s.przekroj} aria-hidden="true">
          {materialy.map((m) => (
            <div key={m.id} {...wybor.dla(m.id)} className={s.warstwa}>
              {rysunki[m.id].przekroj}
            </div>
          ))}
        </div>
      </div>

      <div className={s.opisy}>
        <div aria-live="polite">
          {materialy.map((m) => (
            <div key={m.id} data-material {...wybor.dla(m.id)} className={`${s.opis} tylko-wybrane`}>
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
    </Wybor>
  );
}
