"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";
import { ustawWybor } from "@/lib/wybor";

function ustaw(el: HTMLElement, miesiac: number) {
  const pole = el.querySelector("input")!;
  pole.value = String(miesiac);
  ustawWybor(el, pole.value);
  pole.setAttribute("aria-valuetext", el.querySelector("[data-miesiac] [data-jest]")?.textContent ?? "");
}

// Na start bieżący miesiąc. Raz, gdy rysunek wchodzi na ekran, rok przesuwa się do niego od stycznia.
export function SuwakRoku({ start, ...reszta }: { start: string } & HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const zegar = useRef(0);
  const stop = () => window.clearInterval(zegar.current);

  useEffect(() => {
    const el = ref.current!;
    const cel = new Date().getMonth() + 1;
    ustaw(el, cel);
    const rysunek = el.querySelector("[data-rysunek]")!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (rysunek.getBoundingClientRect().top < window.innerHeight) return;
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting) return;
        obserwator.disconnect();
        let i = 1;
        ustaw(el, i);
        zegar.current = window.setInterval(() => (++i > cel ? window.clearInterval(zegar.current) : ustaw(el, i)), 130);
      },
      { threshold: 0.45 },
    );
    obserwator.observe(rysunek);
    return () => {
      obserwator.disconnect();
      window.clearInterval(zegar.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-stan={start}
      onPointerDown={(e) => e.target instanceof HTMLInputElement && stop()}
      onChange={(e) => {
        stop();
        ustaw(e.currentTarget, Number((e.target as EventTarget as HTMLInputElement).value));
      }}
      {...reszta}
    />
  );
}
