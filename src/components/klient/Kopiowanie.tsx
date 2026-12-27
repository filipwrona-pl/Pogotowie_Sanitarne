"use client";

import { useRef, type HTMLAttributes } from "react";
import { ustawWybor } from "@/lib/wybor";

// Zapas, gdy przeglądarka odmówi dostępu do schowka.
function kopiujStaro(tekst: string) {
  const aktywny = document.activeElement as HTMLElement | null;
  const pole = document.createElement("textarea");
  pole.value = tekst;
  pole.style.cssText = "position:fixed;top:0;opacity:0";
  document.body.append(pole);
  pole.select();
  const ok = document.execCommand("copy");
  pole.remove();
  aktywny?.focus({ preventScroll: true });
  return ok;
}

// Przycisk w środku kopiuje tekst, a stan „gotowy”, „skopiowano” albo „blad” trafia do data-stan.
export function Kopiowanie({ tekst, ...reszta }: { tekst: string } & HTMLAttributes<HTMLSpanElement>) {
  const zegar = useRef(0);

  async function kopiuj(el: HTMLElement) {
    const ok = await navigator.clipboard.writeText(tekst).then(
      () => true,
      () => kopiujStaro(tekst),
    );
    ustawWybor(el, ok ? "skopiowano" : "blad");
    window.clearTimeout(zegar.current);
    zegar.current = window.setTimeout(() => ustawWybor(el, "gotowy"), 1800);
  }

  return (
    <span
      data-stan="gotowy"
      onClick={(e) => (e.target as Element).closest("button") && kopiuj(e.currentTarget)}
      {...reszta}
    />
  );
}
