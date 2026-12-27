"use client";

import { useRef, type HTMLAttributes } from "react";
import { liczba, napisy, START } from "./masa";

// Po zmianie ustawień przepisuje napisy [data-pole], a grubość i rodzaj śniegu oddaje rysunkowi w --cm i data-rodzaj.
export function Przelicznik(p: HTMLAttributes<HTMLDivElement>) {
  const klatka = useRef(0);
  const teraz = useRef<number>(napisy(START).max);

  // Wyświetlana liczba dogania wynik w ok. 300 ms.
  function dogon(pole: HTMLElement, cel: number) {
    cancelAnimationFrame(klatka.current);
    const od = teraz.current;
    const czas = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 300;
    const start = performance.now();
    klatka.current = requestAnimationFrame(function krok(t) {
      const x = Math.min(1, Math.max(0, (t - start) / czas));
      teraz.current = od + (cel - od) * (1 - (1 - x) ** 3);
      pole.textContent = liczba(Math.round(teraz.current));
      if (x < 1) klatka.current = requestAnimationFrame(krok);
    });
  }

  function przelicz(el: HTMLElement, rodzaj = el.dataset.rodzaj!) {
    const [grubosc, powierzchnia] = el.querySelectorAll("input");
    powierzchnia.value = powierzchnia.value.replace(/\D/g, "").slice(0, 5);
    const n = napisy({ rodzaj, cm: Number(grubosc.value), m2: Number(powierzchnia.value) });
    el.dataset.rodzaj = rodzaj;
    el.style.setProperty("--cm", grubosc.value);
    grubosc.setAttribute("aria-valuetext", n.grubosc);
    el.querySelector("svg")!.setAttribute("aria-label", n.rysunek);
    el.querySelectorAll<HTMLElement>("[data-pole]").forEach((e) => {
      const napis = String(n[e.dataset.pole as keyof typeof n]);
      if (e.textContent !== napis) e.textContent = napis;
    });
    el.querySelectorAll<HTMLElement>("[data-wybor]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.wybor === rodzaj)));
    dogon(el.querySelector("[data-plynna]")!, n.max);
  }

  return (
    <div
      data-rodzaj={START.rodzaj}
      onChange={(e) => przelicz(e.currentTarget)}
      onClick={(e) => {
        const rodzaj = (e.target as Element).closest<HTMLElement>("[data-wybor]")?.dataset.wybor;
        if (rodzaj) przelicz(e.currentTarget, rodzaj);
      }}
      {...p}
    />
  );
}
