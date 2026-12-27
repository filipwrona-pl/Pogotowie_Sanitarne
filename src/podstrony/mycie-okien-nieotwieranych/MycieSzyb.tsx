"use client";

import type { HTMLAttributes, PointerEvent } from "react";

// Palec po dotknięciu trzyma pierwsze okno, dlatego okno pod nim wyznacza położenie.
const umyj = (e: PointerEvent<HTMLElement>) => {
  const okno = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-okno]");
  if (okno && e.currentTarget.contains(okno)) okno.dataset.czyste = "";
};

// Okna z data-okno czyszczą się pod kursorem i palcem.
export const MycieSzyb = (p: HTMLAttributes<HTMLDivElement>) => <div onPointerMove={umyj} onPointerDown={umyj} {...p} />;
