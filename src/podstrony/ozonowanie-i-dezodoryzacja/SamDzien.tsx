"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { OdtworzPonownie } from "@/components/OdtworzPonownie";
import { usePokaz } from "@/lib/uzyjPokazu";
import { ustawWybor } from "@/lib/wybor";

const ustaw = (el: HTMLElement, etap: number) => {
  const wybor = el.closest<HTMLElement>("[data-stan]");
  if (wybor) ustawWybor(wybor, `${etap}`);
};

// Czytnik ekranu odczytuje opis tylko po wyborze pory, a nie w trakcie pokazu.
export function SamDzien({ ile, os, rysunek, opisy, className }: { ile: number; os: ReactNode; rysunek: ReactNode; opisy: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const zywy = useRef<HTMLDivElement>(null);
  const { graj, stop } = usePokaz(ref, ile, ustaw, 350, 600);
  const wybrano = (e: MouseEvent) => {
    if (!(e.target as Element).closest("[data-wybor]")) return;
    stop();
    zywy.current?.setAttribute("aria-live", "polite");
  };
  const odNowa = () => {
    zywy.current?.removeAttribute("aria-live");
    graj();
  };
  return (
    <div ref={ref} onClickCapture={wybrano} className="wrap">
      {os}
      <div className={className}>
        {rysunek}
        <div>
          <div ref={zywy}>{opisy}</div>
          <OdtworzPonownie onClick={odNowa} className="mt-5 sm:mt-8" />
        </div>
      </div>
    </div>
  );
}
