import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Kasia", "Warszawa");

export const opinie: TrescOpinii = {
  naglowek: "Opinie o naszej ekipie",
  duza: opinia("Wojtek", "Katowice"),
  male: [opinia("Agnieszka", "Katowice"), opinia("Alicja", "Piotrków Trybunalski")],
  tlo: "mieta",
  uklad: "karta",
};

export const wiecej: TrescUslugi = {
  naglowek: "Opróżnianie mieszkania po zmarłym, przed sprzedażą i remontem",
  tlo: "jasne",
  uklad: "obok",
  czesci: [
    [
      "Likwidacja mieszkania po zmarłym",
      "Rodzina zabiera to, co chce zachować, a my wynosimy meble, ubrania, naczynia i sprzęty. Możesz być przy tym albo zostawić nam listę. Jeśli śmierć nastąpiła w tym mieszkaniu, najpierw potrzebne jest sprzątanie i dezynfekcja.",
    ],
    [
      "Opróżnianie piwnicy i strychu",
      "Cena zależy tu głównie od drogi: schodów, szerokości drzwi i odległości do auta. Zajrzyj za pierwszą warstwę rzeczy, bo z tyłu często stoją najcięższe.",
    ],
    [
      "Mieszkanie przed sprzedażą lub wynajmem",
      "Puste pokoje łatwiej pokazać i sfotografować. Jeśli część mebli ma zostać dla kupującego albo najemcy, powiedz nam które.",
    ],
    [
      "Budynek przed remontem",
      "Z domów i pustostanów wynosimy wyposażenie po poprzednich użytkownikach. Ustalmy kolejność pięter, żeby ekipa remontowa mogła wejść zaraz po nas.",
    ],
    [
      "Sprzątanie po opróżnieniu",
      "Gdy meble znikną, zostaje brud, który był pod nimi. Sprzątamy lokal, a przy starych plamach pomaga [specjalistyczne doczyszczanie](/specjalistyczne-doczyszczanie).",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Opróżnianie mieszkań w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "mieta",
  uklad: "wiersze",
  teksty: [
    "Opróżniamy lokale komunalne i prywatne, także w Rudzie Śląskiej, Rybniku i Tarnowskich Górach.",
    "Sprawdź, czy winda działa i czy można ją zająć na dłużej. Jeździmy też do Tychów i Dąbrowy Górniczej.",
    "Kończy się najem, a mieszkanie jest pełne? Podaj datę oddania kluczy. Przyjeżdżamy też do Oleśnicy i Siechnic.",
    "W domu po rodzicach dochodzi zwykle szopa i drewutnia. Opróżniamy też domy w Rabce-Zdroju i Białym Dunajcu.",
  ],
  dalej: "Mieszkanie do opróżnienia jest gdzie indziej? Zapytaj, przyjmujemy zlecenia [z całej Polski](/cala-polska).",
};
