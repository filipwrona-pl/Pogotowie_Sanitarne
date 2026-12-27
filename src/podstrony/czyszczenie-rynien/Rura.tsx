import { Raz } from "./Raz";
import s from "./style.module.css";

// Odcinek rury spustowej na całą wysokość sekcji. Położenie i grubość: --rx i --rw.
export function Rura({ className = "" }: { className?: string }) {
  return (
    <Raz ukryte className={`${s.rura} ${className}`}>
      <span className={s.rdzen}>
        <span className={s.woda} />
      </span>
      <span className={s.obejma} style={{ top: "22%" }} />
      <span className={s.obejma} style={{ top: "74%" }} />
    </Raz>
  );
}
