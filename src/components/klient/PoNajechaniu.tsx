"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Zdjęcia i mapa w mega menu pobierają się dopiero, gdy kursor albo klawiatura wejdzie do nagłówka.
const Mapa = dynamic(() => import("../MapaRozciagnieta").then((m) => m.MapaRozciagnieta));

export function PoNajechaniu({ children = <Mapa wMenu /> }: { children?: ReactNode }) {
  const [widac, setWidac] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const naglowek = ref.current?.closest("header");
    const nasluch = new AbortController();
    const pokaz = (e: Event) => {
      if (e instanceof PointerEvent && e.pointerType !== "mouse") return;
      setWidac(true);
      nasluch.abort();
    };
    for (const z of ["pointerenter", "focusin"]) naglowek?.addEventListener(z, pokaz, { signal: nasluch.signal });
    return () => nasluch.abort();
  }, []);

  return widac ? children : <span ref={ref} hidden />;
}
