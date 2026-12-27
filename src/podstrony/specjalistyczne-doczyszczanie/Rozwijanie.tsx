"use client";

import type { HTMLAttributes, KeyboardEvent } from "react";

const naKomputerze = () => window.matchMedia("(min-width: 1024px)").matches;

function otworz(przycisk: HTMLElement, jest: boolean) {
  przycisk.setAttribute("aria-expanded", String(jest));
  przycisk.closest("li")?.toggleAttribute("data-otwarty", jest);
}

// Na komputerze otwarty jest zawsze jeden pas, na telefonie każdy rozwija się osobno,
// żeby zwijanie poprzedniego nie przesuwało strony.
function wybierz(lista: HTMLElement, przycisk: HTMLElement) {
  if (!naKomputerze()) return otworz(przycisk, przycisk.getAttribute("aria-expanded") !== "true");
  lista.querySelectorAll<HTMLElement>("[aria-expanded]").forEach((p) => otworz(p, p === przycisk));
}

function klawisz(e: KeyboardEvent<HTMLElement>) {
  const krok = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (!krok) return;
  e.preventDefault();
  const przyciski = [...e.currentTarget.querySelectorAll<HTMLElement>("[aria-expanded]")];
  const nowy = przyciski.at((przyciski.indexOf(e.target as HTMLElement) + krok) % przyciski.length)!;
  nowy.focus();
  if (naKomputerze()) wybierz(e.currentTarget, nowy);
}

export const Rozwijanie = (p: HTMLAttributes<HTMLUListElement>) => (
  <ul
    onClick={(e) => {
      const przycisk = (e.target as Element).closest<HTMLElement>("[aria-expanded]");
      if (przycisk) wybierz(e.currentTarget, przycisk);
    }}
    onKeyDown={klawisz}
    {...p}
  />
);
