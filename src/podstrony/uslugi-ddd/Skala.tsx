import { bezSierot } from "@/lib/tekst";
import s from "./style.module.css";

const MIARY = [
  ["Szczur ma ok. 20 cm bez ogona", "Nocą słychać go w ścianach, a rano widać nadgryzione opakowania i odchody."],
  ["Pluskwa ma ok. 5 mm", "Zobaczysz ją, ale trzeba wiedzieć, gdzie szukać."],
  [
    "Bakteria ma ok. 0,002 mm",
    "Jest 100 tysięcy razy krótsza od szczura. O dezynfekcji decyduje to, co się wydarzyło, bo samych bakterii nie widać.",
  ],
];

// Napisy w jednej skali: 1000 jednostek to 20 cm, więc pluskwa (5 mm) ma 25 jednostek.
export function Skala() {
  return (
    <div className={s.skala}>
      <div>
        <h2 id="skala-h2" className="naglowek-sekcji">
          {bezSierot("Szczura usłyszysz, bakterii nie zobaczysz")}
        </h2>
        <svg viewBox="0 0 1000 183" aria-hidden="true" className={s.szczur}>
          <text x="-4" y="179" textLength="1008" lengthAdjust="spacingAndGlyphs">
            szczur
          </text>
        </svg>
        <svg viewBox="0 0 25 8" aria-hidden="true" className={s.pluskwa}>
          <text x="0" y="6" textLength="25" lengthAdjust="spacingAndGlyphs">
            pluskwa
          </text>
        </svg>
        <p>{bezSierot("Kreseczka pod szczurem to napis „pluskwa” w tej samej skali.")}</p>
      </div>
      <ul className={s.miary}>
        {MIARY.map(([nazwa, tekst]) => (
          <li key={nazwa}>
            <h3>{bezSierot(nazwa)}</h3>
            <p>{bezSierot(tekst)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
