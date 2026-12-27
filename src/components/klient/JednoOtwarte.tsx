"use client";

import { useEffect, useRef, type HTMLAttributes, type MouseEvent } from "react";
import { Wybor } from "./Wybor";

// Rozwijane wiersze, otwarty najwyżej jeden. Strona się nie przewija, chyba że zwijana wyżej treść
// wciągnęłaby kliknięty wiersz pod nagłówek strony: wtedy wiersz zatrzymuje się tuż pod nim.
const POD_NAGLOWKIEM = 104;

export function JednoOtwarte(p: { start: string; tag?: "div" | "ul" } & HTMLAttributes<HTMLElement>) {
  const przerwij = useRef(() => {});
  useEffect(() => () => przerwij.current(), []);

  function trzymajWiersz(e: MouseEvent) {
    const przycisk = (e.target as Element).closest("[aria-expanded]");
    if (!przycisk) return;
    przerwij.current();
    const granica = Math.min(przycisk.getBoundingClientRect().top, POD_NAGLOWKIEM);
    const koniec = performance.now() + 650;
    const nasluch = new AbortController();
    const trzymaj = () => {
      if (nasluch.signal.aborted) return;
      const roznica = przycisk.getBoundingClientRect().top - granica;
      if (roznica <= -1) window.scrollBy({ top: roznica, behavior: "instant" });
      if (performance.now() < koniec) requestAnimationFrame(trzymaj);
      else nasluch.abort();
    };
    przerwij.current = () => nasluch.abort();
    for (const z of ["wheel", "touchmove", "keydown"])
      window.addEventListener(z, przerwij.current, { passive: true, signal: nasluch.signal });
    requestAnimationFrame(trzymaj);
  }

  return <Wybor onClickCapture={trzymajWiersz} {...p} />;
}
