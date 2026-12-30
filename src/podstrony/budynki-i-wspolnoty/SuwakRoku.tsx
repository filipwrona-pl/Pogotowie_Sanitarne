"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";
import { ustawWybor } from "@/lib/wybor";

const START = 350;
const ROK = 2600; // od stycznia do grudnia
const POWROT = 70; // na każdy miesiąc wstecz do bieżącego

function ustaw(el: HTMLElement, miesiac: number) {
  if (el.dataset.stan === String(miesiac)) return;
  ustawWybor(el, String(miesiac));
  el.querySelector("input")!.setAttribute("aria-valuetext", el.querySelector("[data-miesiac] [data-jest]")?.textContent ?? "");
}

// Na start bieżący miesiąc. Gdy rysunek jest na ekranie, suwak raz sam przechodzi od stycznia do grudnia
// i zatrzymuje się na bieżącym miesiącu. Dotknięcie suwaka albo klawisz kończy pokaz.
export function SuwakRoku({ start, ...reszta }: { start: string } & HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const stop = useRef(() => {});

  useEffect(() => {
    const el = ref.current!;
    const pole = el.querySelector("input")!;
    const cel = new Date().getMonth() + 1;
    let klatka = 0;
    pole.value = String(cel);
    ustaw(el, cel);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting) return;
        obserwator.disconnect();
        const poczatek = performance.now() + START;
        const wstecz = (12 - cel) * POWROT;
        pole.step = "any"; // uchwyt sunie płynnie, a miesiąc zmienia się w połowie drogi
        const rysuj = (teraz: number) => {
          const t = teraz - poczatek;
          if (t >= ROK + wstecz) {
            stop.current();
            pole.value = String(cel);
            return ustaw(el, cel);
          }
          if (t >= 0) {
            const x = t < ROK ? 1 + (11 * t) / ROK : 12 - (t - ROK) / POWROT;
            pole.value = String(x);
            ustaw(el, Math.round(x));
          }
          klatka = requestAnimationFrame(rysuj);
        };
        klatka = requestAnimationFrame(rysuj);
      },
      { threshold: 0.6 },
    );
    stop.current = () => {
      obserwator.disconnect();
      cancelAnimationFrame(klatka);
      pole.step = "1";
    };
    obserwator.observe(el.querySelector("[data-rysunek]")!);
    return () => stop.current();
  }, []);

  const dotkniecie = (e: { target: EventTarget }) => e.target instanceof HTMLInputElement && stop.current();
  return (
    <div
      ref={ref}
      data-stan={start}
      onPointerDown={dotkniecie}
      onKeyDown={dotkniecie}
      onChange={(e) => {
        stop.current();
        ustaw(e.currentTarget, Number((e.target as EventTarget as HTMLInputElement).value));
      }}
      {...reszta}
    />
  );
}
