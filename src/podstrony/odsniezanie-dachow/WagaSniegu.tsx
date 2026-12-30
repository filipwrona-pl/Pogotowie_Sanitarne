import type { CSSProperties } from "react";
import { Wejscie } from "@/components/klient/Wejscie";
import { bezSierot } from "@/lib/tekst";
import { GRUBOSC, SNIEG } from "./masa";
import s from "./style.module.css";

const NAJWIECEJ = Math.max(...SNIEG.map((x) => x.kg));

// Ta sama warstwa w trzech stanach. Wysokość słupka odpowiada wadze.
export function WagaSniegu() {
  return (
    <div className={s.waga}>
      <div>
        <p className="text-lg text-na-czarnym">
          {bezSierot(`Tyle waży ${GRUBOSC} cm śniegu na jednym metrze kwadratowym dachu. Po odwilży ta sama warstwa może być cztery razy cięższa.`)}
        </p>
        <p className="mt-4 text-lg text-white">
          {bezSierot("Na dachu, który ma 200 m², mokry śnieg może ważyć nawet 48 ton. To tyle co 32 samochody osobowe.")}
        </p>
      </div>
      <Wejscie tag="ul" className={s.slupki}>
        {SNIEG.map((x) => (
          <li key={x.id}>
            <p className={s.ile}>
              <span>do</span> {x.kg} kg
            </p>
            <div className={s.slupek} data-snieg={x.id} style={{ "--ile": x.kg / NAJWIECEJ } as CSSProperties} />
            <h3 className="mt-3 text-[18px] leading-tight sm:text-[22px]">{x.nazwa}</h3>
            <p className="mt-1 text-sm text-na-czarnym sm:text-base">{bezSierot(x.opis)}</p>
          </li>
        ))}
      </Wejscie>
    </div>
  );
}
