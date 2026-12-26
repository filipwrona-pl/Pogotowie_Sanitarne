import { bezSierot } from "@/lib/tekst";
import s from "./style.module.css";

// Napisy w jednej skali: 1000 jednostek to 20 cm, więc pluskwa (5 mm) ma 25 jednostek.
export function Skala() {
  return (
    <div className={s.skala}>
      <svg viewBox="0 0 1000 183" aria-hidden="true" className={s.szczur}>
        <text x="-4" y="179" textLength="1008" lengthAdjust="spacingAndGlyphs">
          szczur
        </text>
      </svg>
      <div className={s.miarka}>
        <h3>{bezSierot("Szczur ma ok. 20 cm bez ogona")}</h3>
        <p>{bezSierot("Nocą słychać go w ścianach, a rano widać nadgryzione opakowania i odchody.")}</p>
      </div>
      <div className={s.male}>
        <div className={s.pluskwa}>
          <svg viewBox="0 0 25 8" aria-hidden="true">
            <text x="0" y="6" textLength="25" lengthAdjust="spacingAndGlyphs">
              pluskwa
            </text>
          </svg>
          <div>
            <h3>{bezSierot("Pluskwa ma ok. 5 mm")}</h3>
            <p>
              {bezSierot("Kreseczka obok to napis „pluskwa” w tej samej skali. Pluskwę zobaczysz, ale trzeba wiedzieć, gdzie szukać.")}
            </p>
          </div>
        </div>
        <div>
          <h3>{bezSierot("Bakteria ma ok. 0,002 mm")}</h3>
          <p>
            {bezSierot(
              "Jest 100 tysięcy razy krótsza od szczura i tutaj już się nie zmieści. O dezynfekcji decyduje to, co się wydarzyło, bo samych bakterii nie widać.",
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
