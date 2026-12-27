"use client";

import { RotateCcw } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { useWejscie } from "@/lib/uzyjWejscia";
import s from "./style.module.css";

// Uruchamia zmywanie, gdy napis wejdzie w kadr, i po każdym kliknięciu.
export function Zmywanie({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [powtorka, setPowtorka] = useState(0);
  const [widac, setWidac] = useState(false); // tylko przy ograniczonym ruchu
  useWejscie(ref, { start: 0.7, dol: 0, prog: 0.45 });

  const pokaz = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setWidac((w) => !w);
    else setPowtorka((p) => p + 1);
  };

  return (
    <>
      <div ref={ref} className={s.napis} data-widac={widac || undefined} aria-hidden="true">
        <div key={powtorka} className={powtorka ? s.odNowa : undefined}>
          {children}
        </div>
      </div>
      <button type="button" onClick={pokaz} className={s.powtorz}>
        <RotateCcw aria-hidden="true" className="size-4 shrink-0" />
        {widac ? "Schowaj napis" : "Pokaż napis jeszcze raz"}
      </button>
    </>
  );
}
