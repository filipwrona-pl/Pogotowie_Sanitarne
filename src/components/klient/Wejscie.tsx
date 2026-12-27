"use client";

import { useRef, type HTMLAttributes } from "react";
import { useWejscie, type OpcjeWejscia } from "@/lib/uzyjWejscia";

// Element z jedną animacją po wejściu na ekran. Zawartość powstaje na serwerze.
export function Wejscie({
  start,
  dol,
  prog,
  tag: Tag = "div",
  ...reszta
}: OpcjeWejscia & { tag?: "div" | "ul" } & HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLDivElement & HTMLUListElement>(null);
  useWejscie(ref, { start, dol, prog });
  return <Tag ref={ref} {...reszta} />;
}
