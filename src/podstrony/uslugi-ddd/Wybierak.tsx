import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { Wejscie } from "@/components/klient/Wejscie";
import { Wybor } from "@/components/klient/Wybor";
import { bezSierot } from "@/lib/tekst";
import { naStart } from "@/lib/wybor";
import { slowa, sprawy } from "./sprawy";
import s from "./style.module.css";

// Trzy słowa są zawsze w HTML. Wybrana sprawa podświetla te, których dotyczy, a resztę przygasza.
// Wyróżnione litery wskakują raz, gdy słowa pojawią się na ekranie.
const wybor = naStart("");

export function Wybierak() {
  return (
    <Wybor start="" data-bez-pojaw className={s.wybierak}>
      <Wejscie tag="ul" start={0.75} dol={30} className={s.slowa}>
        {slowa.map((x) => (
          <li
            key={x.slug}
            className={s.slowo}
            {...wybor.dla(sprawy.flatMap((sprawa, i) => (sprawa.slowa.includes(x.slug) ? i : [])).join(" "))}
          >
            <h2>
              <a href={`/${x.slug}`}>
                {x.czesci[0]}
                <span className={s.klucz}>
                  <span>{x.czesci[1]}</span>
                </span>
                {x.czesci[2]}
              </a>
            </h2>
            <p>
              <strong>{x.naCo}</strong>
              <span>{x.skojarzenie}</span>
            </p>
          </li>
        ))}
      </Wejscie>

      <div className={s.panel}>
        <p id="sprawy" className="font-display text-[22px] leading-tight font-extrabold tracking-[-0.01em]">
          Co się u&nbsp;Ciebie dzieje?
        </p>
        {/* Wszystkie odpowiedzi leżą w jednej komórce, więc wysokość się nie zmienia */}
        <div aria-live="polite" className={`${s.odpowiedzi} ${s.linki}`}>
          <p {...wybor.dla("")}>Wybierz sprawę z listy. Podświetlimy pasującą usługę, a w tym miejscu napiszemy, od czego zacząć.</p>
          {sprawy.map((x, i) => (
            <p key={x.nazwa} {...wybor.dla(`${i}`)}>
              {zeZnacznikami(x.odpowiedz)}
            </p>
          ))}
        </div>
        <div role="group" aria-labelledby="sprawy" className={s.sprawy}>
          {sprawy.map((x, i) => (
            <button key={x.nazwa} type="button" {...wybor.opcja(`${i}`)} data-odznacz>
              {bezSierot(x.nazwa)}
            </button>
          ))}
        </div>
      </div>
    </Wybor>
  );
}
