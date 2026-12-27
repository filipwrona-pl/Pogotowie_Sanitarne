"use client";

import { useEffect, useRef, type CSSProperties } from "react";

// Pasek pod kartami przesuwanymi palcem: pokazuje, która część jest na ekranie. Lista stoi tuż przed nim.
export function PostepTasmy({ ile }: { ile: number }) {
  const pasek = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lista = pasek.current?.previousElementSibling;
    if (!lista) return;
    const pokaz = () => {
      const droga = lista.scrollWidth - lista.clientWidth;
      pasek.current?.style.setProperty("--postep", String(droga > 0 ? Math.min(1, Math.max(0, lista.scrollLeft / droga)) : 0));
    };
    lista.addEventListener("scroll", pokaz, { passive: true });
    return () => lista.removeEventListener("scroll", pokaz);
  }, []);

  if (ile < 2) return null;
  return (
    <div ref={pasek} aria-hidden="true" className="tasma-postep" style={{ "--ile": ile } as CSSProperties}>
      <span />
    </div>
  );
}
