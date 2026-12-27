import { Check, Copy } from "lucide-react";
import { Kopiowanie } from "@/components/klient/Kopiowanie";
import { naStart } from "@/lib/wybor";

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

const wybor = naStart("gotowy");

export function Kopiuj({
  wartosc,
  podpowiedz,
  className = "",
}: {
  wartosc: string;
  podpowiedz: string;
  className?: string;
}) {
  const napisy = [
    ["gotowy", podpowiedz],
    ["skopiowano", "Skopiowano"],
    ["blad", "Nie udało się"],
  ];

  return (
    <Kopiowanie tekst={wartosc} className={`plyn ${className}`}>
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
          <span key={s} {...wybor.dla(s)}>
            {n}
          </span>
        ))}
      </span>
      <button type="button" aria-label={`${podpowiedz}: ${wartosc}`}>
        <Copy aria-hidden="true" {...wybor.dla("gotowy blad")} />
        <Check aria-hidden="true" {...wybor.dla("skopiowano")} strokeWidth={2.4} />
      </button>
      <span role="status" className="sr-only">
        {napisy.slice(1).map(([s, n]) => (
          <span key={s} {...wybor.dla(s)} className="tylko-wybrane">
            {n}
          </span>
        ))}
      </span>
    </Kopiowanie>
  );
}
