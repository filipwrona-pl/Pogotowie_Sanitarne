import type { CSSProperties, ReactNode } from "react";
import { Wejscie } from "./klient/Wejscie";

// Zdjęcie wyskakuje raz, gdy czytelnik jest już przy tekście.
// Miejsce na nie jest zarezerwowane od początku, więc tekst się nie przesuwa.
// Bez skryptu i przy ograniczonym ruchu zdjęcie po prostu widać.
export function ZdjecieNagle({
  children,
  kat = 3,
  className = "",
}: {
  children: ReactNode;
  kat?: number; // przechylenie na komputerze, w stopniach
  className?: string;
}) {
  return (
    <Wejscie
      dol={42}
      data-bez-pojaw
      className={`zdjecie-nagle ${className}`}
      style={{ "--kat": `${kat}deg` } as CSSProperties}
    >
      {children}
    </Wejscie>
  );
}
