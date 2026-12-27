import { Fragment, type ReactNode } from "react";
import { Wybor } from "@/components/klient/Wybor";
import { naStart } from "@/lib/wybor";
import s from "./style.module.css";

const wybor = naStart("0");

// Jedno duże zdanie, w którym każdą usługę można wskazać. Szczegół stoi obok, a na telefonie pod zdaniem.
export function Zdanie({ czesci, szczegoly }: { czesci: { przed: string; fraza: number; po: string }[]; szczegoly: { fraza: string; tresc: ReactNode }[] }) {
  return (
    <Wybor start="0" data-bez-pojaw className={s.zdanieUklad}>
      <p className={s.zdanie}>
        {czesci.map(({ przed, fraza, po }) => {
          // Jednoliterowe „i” i znak przestankowy zostają w tej samej linii co fraza.
          const spojnik = przed === "i ";
          return (
            <Fragment key={fraza}>
              {spojnik ? przed.slice(0, -2) : przed}
              <span className={s.razem}>
                {spojnik ? "i " : ""}
                <button type="button" {...wybor.opcja(`${fraza}`)} data-najechanie="" className={s.fraza}>
                  {szczegoly[fraza].fraza}
                </button>
                {po}
              </span>{" "}
            </Fragment>
          );
        })}
      </p>
      <div className={s.szczegoly} aria-live="polite">
        {szczegoly.map((x, i) => (
          <div key={x.fraza} {...wybor.dla(`${i}`)} className={s.opis}>
            {x.tresc}
          </div>
        ))}
      </div>
    </Wybor>
  );
}
