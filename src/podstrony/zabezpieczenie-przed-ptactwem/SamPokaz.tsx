"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { usePokaz } from "@/lib/uzyjPokazu";
import { ustawWybor } from "@/lib/wybor";
import { miejsca } from "./miejsca";

const zdejmij = (el: HTMLElement) => el.querySelectorAll("[data-zostaje]").forEach((e) => e.removeAttribute("data-jest"));
const ustaw = (el: HTMLElement, etap: number) => {
  if (!etap) zdejmij(el);
  const wybor = el.closest<HTMLElement>("[data-stan]");
  if (wybor) ustawWybor(wybor, miejsca[etap].id);
};

// Zabezpieczenia zakładają się po kolei, raz, gdy rysunek jest na ekranie. Potem wybiera czytelnik.
export function SamPokaz({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { stop } = usePokaz(ref, miejsca.length, ustaw, 350, 450);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) zdejmij(ref.current!);
  }, []);
  const wybrano = (e: MouseEvent<HTMLElement>) => {
    if (!(e.target as Element).closest("[data-wybor]")) return;
    stop();
    e.currentTarget.closest("[data-stan]")?.querySelector("[data-opisy]")?.setAttribute("aria-live", "polite");
  };
  return (
    <div ref={ref} onClickCapture={wybrano} data-bez-pojaw className={className}>
      {children}
    </div>
  );
}
