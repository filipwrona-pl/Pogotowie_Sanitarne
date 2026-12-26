"use client";

import { useEffect, useRef, type ReactNode } from "react";

const POSTOJ = 2400;

// Przechodzi przez etapy sam, jeden raz, gdy rysunek jest na ekranie. Wybór etapu przez czytelnika kończy pokaz.
export function SameEtapy({ ile, className, children }: { ile: number; className: string; children: ReactNode }) {
  const ref = useRef<HTMLFieldSetElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let czas = 0;
    let etap = 0;
    const pola = el.querySelectorAll<HTMLInputElement>("input[type=radio]");
    const dalej = () => {
      etap += 1;
      pola[etap].checked = true;
      if (etap < ile - 1) czas = window.setTimeout(dalej, POSTOJ);
      else koniec();
    };
    const widok = new IntersectionObserver(
      ([w]) => {
        clearTimeout(czas);
        if (w.isIntersecting) czas = window.setTimeout(dalej, POSTOJ / 2);
      },
      { threshold: 0.5 },
    );
    const koniec = () => {
      clearTimeout(czas);
      widok.disconnect();
    };
    widok.observe(el);
    el.addEventListener("change", koniec);
    el.addEventListener("focusin", koniec);
    return () => {
      koniec();
      el.removeEventListener("change", koniec);
      el.removeEventListener("focusin", koniec);
    };
  }, [ile]);

  return (
    <fieldset ref={ref} data-bez-pojaw className={className}>
      {children}
    </fieldset>
  );
}
