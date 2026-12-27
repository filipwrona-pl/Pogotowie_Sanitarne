"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

// Napis przesuwa się w poziomie tylko przy przewijaniu strony, z lekką bezwładnością. Zawartość jest w nim dwa razy.
export function NapisPrzesuwany(p: HTMLAttributes<HTMLDivElement>) {
  const napis = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = napis.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let klatka = 0;
    let teraz = Number.NaN;
    const licz = () => {
      klatka = 0;
      if (mq.matches) {
        el.style.transform = "";
        return;
      }
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      const cel = (window.innerHeight - r.top) * 0.45;
      teraz = Number.isNaN(teraz) ? cel : teraz + (cel - teraz) * 0.14;
      if (Math.abs(cel - teraz) > 0.3) klatka = requestAnimationFrame(licz);
      else teraz = cel;
      const pol = el.scrollWidth / 2;
      const x = -(((teraz % pol) + pol) % pol);
      el.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    };
    const naPrzewijanie = () => {
      if (!klatka) klatka = requestAnimationFrame(licz);
    };
    licz();
    window.addEventListener("scroll", naPrzewijanie, { passive: true });
    window.addEventListener("resize", naPrzewijanie);
    return () => {
      cancelAnimationFrame(klatka);
      window.removeEventListener("scroll", naPrzewijanie);
      window.removeEventListener("resize", naPrzewijanie);
    };
  }, []);

  return <div ref={napis} {...p} />;
}
