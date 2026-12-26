"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

// Kopiowanie numeru albo maila.
// Z okrągłego przycisku wypływa dymek z podpowiedzią i odrywa się jak kropla, po zjechaniu
// kursorem wpływa z powrotem. Kształty skleja filtr #plyn (FiltrPlynu), napis leży nad nimi.
export function FiltrPlynu() {
  return (
    <svg aria-hidden="true" className="absolute size-0">
      <filter id="plyn" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="rozmyte" />
        <feColorMatrix in="rozmyte" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
      </filter>
    </svg>
  );
}

// Zapas, gdy przeglądarka odmówi dostępu do schowka.
function kopiujStaro(tekst: string) {
  const aktywny = document.activeElement as HTMLElement | null;
  const pole = document.createElement("textarea");
  pole.value = tekst;
  pole.style.cssText = "position:fixed;top:0;opacity:0";
  document.body.append(pole);
  pole.select();
  const ok = document.execCommand("copy");
  pole.remove();
  aktywny?.focus({ preventScroll: true });
  return ok;
}

export const zapiszWSchowku = (tekst: string) =>
  navigator.clipboard.writeText(tekst).then(
    () => true,
    () => kopiujStaro(tekst),
  );

type Stan = "gotowy" | "skopiowano" | "blad";

export function Kopiuj({
  wartosc,
  podpowiedz,
  className = "",
}: {
  wartosc: string;
  podpowiedz: string;
  className?: string;
}) {
  const [stan, setStan] = useState<Stan>("gotowy");
  const zegar = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(zegar.current), []);

  async function kopiuj() {
    const udaloSie = await zapiszWSchowku(wartosc);
    setStan(udaloSie ? "skopiowano" : "blad");
    window.clearTimeout(zegar.current);
    zegar.current = window.setTimeout(() => setStan("gotowy"), 1800);
  }

  const napisy: [Stan, string][] = [
    ["gotowy", podpowiedz],
    ["skopiowano", "Skopiowano"],
    ["blad", "Nie udało się"],
  ];

  return (
    <span className={`plyn ${className}`} data-stan={stan}>
      <span className="plyn-ksztalt" aria-hidden="true">
        <span className="plyn-kolo" />
        <span className="plyn-dymek">
          {napisy.map(([s, n]) => (
            <span key={s}>{n}</span>
          ))}
        </span>
      </span>
      <span className="plyn-napis" aria-hidden="true">
        {napisy.map(([s, n]) => (
          <span key={s} data-widoczny={s === stan}>
            {n}
          </span>
        ))}
      </span>
      <button type="button" onClick={kopiuj} aria-label={`${podpowiedz}: ${wartosc}`}>
        <Copy aria-hidden="true" data-widoczny={stan !== "skopiowano"} />
        <Check aria-hidden="true" data-widoczny={stan === "skopiowano"} strokeWidth={2.4} />
      </button>
      <span role="status" className="sr-only">
        {stan === "gotowy" ? "" : napisy.find(([s]) => s === stan)?.[1]}
      </span>
    </span>
  );
}
