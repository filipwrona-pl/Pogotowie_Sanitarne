"use client";

import { useEffect, type HTMLAttributes, type MouseEvent } from "react";
import { pusc, trzymajWiersz } from "@/lib/trzymajWiersz";
import { Wybor } from "./Wybor";

function klik(e: MouseEvent) {
  const przycisk = (e.target as Element).closest("[aria-expanded]");
  if (przycisk) trzymajWiersz(przycisk);
}

// Rozwijane wiersze, otwarty najwyżej jeden.
export function JednoOtwarte(p: { start: string; tag?: "div" | "ul" } & HTMLAttributes<HTMLElement>) {
  useEffect(() => pusc, []);
  return <Wybor onClickCapture={klik} {...p} />;
}
