"use client";

import type { HTMLAttributes, KeyboardEvent, SyntheticEvent } from "react";
import { kliknijWybor } from "@/lib/wybor";

const KROKI: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1, Home: 0, End: 0 };

// Atrybuty opisuje lib/wybor.ts. data-najechanie wybiera też kursorem, a z wartością „fokus” także klawiaturą.
export function Wybor({ start, tag: Tag = "div", ...reszta }: { start: string; tag?: "div" | "ul" } & HTMLAttributes<HTMLElement>) {
  const wybierz = (e: SyntheticEvent<HTMLElement>, selektor: string) => {
    const opcja = (e.target as Element).closest<HTMLElement>(selektor);
    if (opcja?.localName === "summary") e.preventDefault();
    if (opcja) kliknijWybor(e.currentTarget, opcja);
  };
  const klawisz = (e: KeyboardEvent<HTMLElement>) => {
    const zakladki = [...((e.target as Element).closest("[role=tablist]")?.querySelectorAll<HTMLElement>("[role=tab]") ?? [])];
    if (!zakladki.length || !(e.key in KROKI)) return;
    e.preventDefault();
    const od = e.key === "Home" ? 0 : e.key === "End" ? -1 : zakladki.indexOf(e.target as HTMLElement);
    const cel = zakladki.at((od + KROKI[e.key]) % zakladki.length)!;
    kliknijWybor(e.currentTarget, cel);
    cel.focus();
  };
  return (
    <Tag
      data-stan={start}
      onClick={(e) => wybierz(e, "[data-wybor]")}
      onPointerOver={(e) => e.pointerType === "mouse" && wybierz(e, "[data-najechanie]:not([data-jest], [aria-pressed=true])")}
      onFocus={(e) => wybierz(e, "[data-najechanie=fokus]:not([data-jest])")}
      onKeyDown={klawisz}
      {...reszta}
    />
  );
}
