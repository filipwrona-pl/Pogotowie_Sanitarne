"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { OdtworzPonownie } from "@/components/OdtworzPonownie";
import { usePokaz } from "@/lib/uzyjPokazu";
import s from "./style.module.css";

const ustaw = (el: HTMLElement, etap: number) => {
  el.querySelectorAll<HTMLInputElement>("input[type=radio]")[etap].checked = true;
};

export function SameEtapy({ ile, className, children }: { ile: number; className: string; children: ReactNode }) {
  const ref = useRef<HTMLFieldSetElement>(null);
  const { graj, stop } = usePokaz(ref, ile, ustaw, 350, 500);
  // Kliknięcie, a nie onChange: React pomija zmianę pola, które wcześniej zaznaczył pokaz.
  const wybrano = (e: MouseEvent) => e.target instanceof HTMLInputElement && stop();
  return (
    <fieldset ref={ref} onClick={wybrano} data-bez-pojaw className={className}>
      {children}
      <OdtworzPonownie onClick={graj} className={s.powtorz} />
    </fieldset>
  );
}
