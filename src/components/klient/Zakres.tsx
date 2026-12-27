"use client";

import type { InputHTMLAttributes } from "react";

// Suwak, który zapisuje wartość w zmiennej --ile elementu nadrzędnego. # w opisie to miejsce na liczbę.
export function Zakres({ opis, ...reszta }: { opis: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type="range"
      autoComplete="off"
      aria-valuetext={opis.replace("#", String(reszta.defaultValue))}
      onChange={({ currentTarget: pole }) => {
        pole.closest<HTMLElement>("[data-zakres]")?.style.setProperty("--ile", pole.value);
        pole.setAttribute("aria-valuetext", opis.replace("#", pole.value));
      }}
      {...reszta}
    />
  );
}
