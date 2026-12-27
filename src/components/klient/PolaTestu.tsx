"use client";

import type { ChangeEvent, HTMLAttributes } from "react";
import { ustawWybor } from "@/lib/wybor";

// Test z polami do zaznaczania. Każde pole ma w `value` wynik, który daje. Wygrywa ostatni zaznaczony na liście,
// a pole „nic” wyklucza pozostałe. Liczba zaznaczonych objawów trafia do zmiennej --objawy.
function policz(e: ChangeEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const zmienione = e.target as Element as HTMLInputElement;
  const pola = [...el.querySelectorAll("input")];
  if (zmienione.checked)
    for (const p of pola) if ((p.value === "nic") !== (zmienione.value === "nic")) p.checked = false;
  const zaznaczone = pola.filter((p) => p.checked);
  el.style.setProperty("--objawy", String(zaznaczone.filter((p) => p.value !== "nic").length));
  ustawWybor(el, zaznaczone.at(-1)?.value ?? "start");
}

export const PolaTestu = (p: HTMLAttributes<HTMLDivElement>) => <div data-stan="start" onChange={policz} {...p} />;
