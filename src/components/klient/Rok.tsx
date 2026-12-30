"use client";

import { useEffect, useRef } from "react";

const START = 2027;

const rok = () => Math.max(START, new Date().getFullYear());

// Bieżący rok. Strony powstają przy budowaniu, więc przeglądarka poprawia rok bez nowego wdrożenia.
export function Rok() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    ref.current!.textContent = String(rok());
  }, []);
  return (
    <span ref={ref} suppressHydrationWarning>
      {rok()}
    </span>
  );
}
