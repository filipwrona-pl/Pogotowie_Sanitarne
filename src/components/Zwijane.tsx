import type { ReactNode } from "react";
import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { naStart } from "@/lib/wybor";

// Na telefonie wiersz rozwijany w liście <JednoOtwarte start="0" className="zwijane">, od 640 px zwykły nagłówek z tekstem.
// Przycisk leży na nagłówku, więc tytuł jest w HTML raz. Style: .zwijane w globals.css.
export function Zwijany({
  nr,
  grupa = "",
  tytul,
  className = "",
  poziom: Naglowek = "h3",
  children,
}: {
  nr: number;
  grupa?: string; // przedrostek, gdy w środku wierszy są kolejne rozwijane wiersze, np. "grupa:"
  tytul: ReactNode;
  className?: string;
  poziom?: "h3" | "h4" | "div";
  children: ReactNode;
}) {
  const id = useId();
  const wybor = naStart(`${grupa}0`);
  const wartosc = `${grupa}${nr}`;
  return (
    <>
      <Naglowek id={`${id}-t`} className={`zwijany-tytul ${className}`}>
        {tytul}
        <button
          type="button"
          {...wybor.opcja(wartosc, "aria-expanded")}
          data-odznacz=""
          aria-labelledby={`${id}-t`}
          aria-controls={`${id}-o`}
          className="zwijany-przycisk"
        >
          <ChevronDown aria-hidden="true" className="size-5" strokeWidth={2.2} />
        </button>
      </Naglowek>
      <div id={`${id}-o`} {...wybor.dla(wartosc)} className="zwijana-tresc">
        <div>{children}</div>
      </div>
    </>
  );
}
