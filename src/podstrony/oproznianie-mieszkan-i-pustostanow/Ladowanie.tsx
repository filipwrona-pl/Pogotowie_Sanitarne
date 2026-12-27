"use client";

import { useRef, type HTMLAttributes } from "react";
import { zdanie } from "./zdanie";

// Kliknięte miejsce [data-biernik] dokłada albo zabiera swój blok rzeczy [data-blok].
// Ładujemy od kabiny do tyłu, w kolejności klikania. Blok, który nie mieści się w pierwszym aucie, trafia do drugiego.
export function Ladowanie({ dlugosc, start, ...reszta }: { dlugosc: number; start: string } & HTMLAttributes<HTMLDivElement>) {
  const wybrane = useRef([start]);

  function przelacz(el: HTMLElement, przycisk: HTMLElement) {
    const { id } = przycisk;
    const jest = wybrane.current.includes(id);
    wybrane.current = jest ? wybrane.current.filter((x) => x !== id) : [...wybrane.current, id];
    przycisk.setAttribute("aria-pressed", String(!jest));

    const wolne = [dlugosc, dlugosc];
    el.querySelectorAll<SVGElement>("[data-blok]").forEach((b) => b.removeAttribute("data-jest"));
    const miejsca = wybrane.current.map((m) => {
      const { szer, biernik, rzeczy } = el.querySelector<HTMLElement>(`#${m}`)!.dataset;
      const auto = wolne[0] >= Number(szer) ? 0 : 1;
      wolne[auto] -= Number(szer);
      const blok = el.querySelector<SVGElement>(`[data-blok="${m} ${auto}"]`)!;
      blok.style.setProperty("--od", String(wolne[auto]));
      blok.setAttribute("data-jest", "");
      return { biernik: biernik!, rzeczy: rzeczy!.split("|") };
    });
    el.querySelectorAll<SVGElement>("[data-blok]:not([data-jest])").forEach((b) => b.style.removeProperty("--od"));
    el.querySelector<HTMLElement>("[data-dwa]")!.dataset.dwa = String(wolne[1] < dlugosc);
    el.querySelector("[aria-live]")!.textContent = zdanie(miejsca);
  }

  return (
    <div
      onClick={(e) => {
        const przycisk = (e.target as Element).closest<HTMLElement>("[data-biernik]");
        if (przycisk) przelacz(e.currentTarget, przycisk);
      }}
      {...reszta}
    />
  );
}
