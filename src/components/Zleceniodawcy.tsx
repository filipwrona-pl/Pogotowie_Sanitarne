import { Wybor } from "@/components/klient/Wybor";
import { naStart } from "@/lib/wybor";

// Rodzaje instytucji i zakres prac z umów w Centralnym Rejestrze Umów i Biuletynie Zamówień Publicznych.
const zleceniodawcy = [
  ["Budynki komunalne", "Dezynfekcja po zgonie i zalaniu, opróżnianie lokali, wywóz odpadów, odśnieżanie dachów."],
  ["Szpital", "Zwalczamy owady i gryzonie. Umowa jest na trzy lata."],
  ["Komenda policji", "Deratyzacja, dwie umowy."],
  ["Uczelnia medyczna", "Deratyzacja."],
  ["Liceum", "Usunięcie martwych ptaków, dezynfekcja i sprzątanie."],
  ["Urząd miasta", "Usuwanie dzikich wysypisk."],
  ["Zarząd dróg", "Usunięcie ptasich gniazd i zabezpieczenie okien przed kolejnymi."],
] as const;

const wybor = naStart("0");

// Wskazany wiersz się rozjaśnia, na telefonie zakres prac stoi pod nazwą (.zlecenia w globals.css).
export function Zleceniodawcy() {
  return (
    <Wybor tag="ul" start="0" className="zlecenia" data-bez-pojaw>
      {zleceniodawcy.map(([nazwa, praca], i) => (
        <li key={nazwa} data-wybor={i} data-najechanie="" {...wybor.dla(`${i}`)}>
          <h3 className="zlecenia-nazwa">{nazwa}</h3>
          <p className="zlecenia-praca">{praca}</p>
        </li>
      ))}
    </Wybor>
  );
}
