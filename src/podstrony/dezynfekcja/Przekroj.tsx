"use client";

import { useRef } from "react";
import { PrzekrojBrud, PrzekrojCzysty } from "./Rysunki";
import s from "./style.module.css";
import { useWejscie } from "./uzyjWejscia";

export function Przekroj() {
  const ref = useRef<HTMLDivElement>(null);
  useWejscie(ref);
  return (
    <div ref={ref} data-bez-pojaw className={s.przekroj}>
      <figure>
        <figcaption>Na brudzie środek zatrzymuje się na wierzchu.</figcaption>
        <PrzekrojBrud />
      </figure>
      <figure>
        <figcaption>Na umytej powierzchni pokrywa wszystko.</figcaption>
        <PrzekrojCzysty />
      </figure>
    </div>
  );
}
