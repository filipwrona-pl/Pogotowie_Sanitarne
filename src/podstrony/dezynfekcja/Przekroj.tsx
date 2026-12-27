import { Wejscie } from "@/components/klient/Wejscie";
import { PrzekrojBrud, PrzekrojCzysty } from "./Rysunki";
import s from "./style.module.css";

export function Przekroj() {
  return (
    <Wejscie data-bez-pojaw className={s.przekroj}>
      <figure>
        <figcaption>Na brudzie środek zatrzymuje się na wierzchu.</figcaption>
        <PrzekrojBrud />
      </figure>
      <figure>
        <figcaption>Na umytej powierzchni pokrywa wszystko.</figcaption>
        <PrzekrojCzysty />
      </figure>
    </Wejscie>
  );
}
