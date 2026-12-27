"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

// Pasek pojawia się, gdy przyciski z hero schowają się pod nagłówkiem, i zostaje do końca strony (data-pasek na html).
// Przy formularzu dostaje data-formularz.
export function PasekRuch(p: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pasek = ref.current;
    const html = document.documentElement;
    const przyciski = document.querySelector("[data-hero-kontakt]");
    if (!przyciski || !pasek) return;
    const formularz = document.querySelector("#kontakt form");
    const ustaw = () => {
      const widoczny = przyciski.getBoundingClientRect().bottom < 84;
      const f = formularz?.getBoundingClientRect();
      html.toggleAttribute("data-pasek", widoczny);
      pasek.inert = !widoczny;
      pasek.toggleAttribute("data-formularz", !!f && f.top < window.innerHeight - 84 && f.bottom > 84);
    };
    window.addEventListener("scroll", ustaw, { passive: true });
    window.addEventListener("resize", ustaw);
    ustaw();
    return () => {
      window.removeEventListener("scroll", ustaw);
      window.removeEventListener("resize", ustaw);
      html.removeAttribute("data-pasek");
    };
  }, []);

  return <div ref={ref} inert {...p} />;
}
