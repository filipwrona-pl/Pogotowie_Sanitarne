import { opinia, type TrescMiast, type TrescPrac, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Wojtek", "Katowice");

export const prace: TrescPrac = {
  naglowek: "Co opróżniamy",
  tlo: "czern",
  uklad: "kolumny",
  prace: [
    { nazwa: "Opróżnianie mieszkań", opis: "Całe mieszkanie albo wybrane pokoje." },
    { nazwa: "Opróżnianie piwnic", opis: "Także z rzeczy, które stoją tam od lat." },
    { nazwa: "Opróżnianie strychów", opis: "Znosimy wszystko do auta." },
    { nazwa: "Opróżnianie garaży", opis: "Regały, opony, farby i stare sprzęty." },
    { nazwa: "Opróżnianie komórek lokatorskich", opis: "Jedna komórka albo cały korytarz." },
    { nazwa: "Opróżnianie pomieszczeń gospodarczych", opis: "Szopy, drewutnie i budynki gospodarcze." },
    { nazwa: "Opróżnianie budynków przeznaczonych do remontu", opis: "Domy i pustostany, piętro po piętrze." },
    { nazwa: "Likwidacja wyposażenia mieszkań", opis: "Meble, sprzęty, ubrania i naczynia." },
  ],
};

export const wiecej: TrescUslugi = {
  naglowek: "Opróżnianie mieszkania|po zmarłym, przed sprzedażą i remontem",
  tlo: "zielen",
  uklad: "kolumny",
  czesci: [
    [
      "Likwidacja mieszkania po zmarłym",
      "Rodzina zabiera to, co chce zachować, resztę wynosimy my. Jeśli śmierć nastąpiła w tym mieszkaniu, najpierw potrzebne jest [sprzątanie po zgonie](/sprzatanie-po-zgonie).",
    ],
    [
      "Opróżnianie piwnicy i strychu",
      "Cena zależy głównie od schodów i odległości do auta. Mieszkanie pełne po sufit to zwykle [sprzątanie po zbieraczach](/sprzatanie-po-zbieraczach).",
    ],
    [
      "Mieszkanie przed sprzedażą lub wynajmem",
      "Jeśli część mebli ma zostać dla kupującego albo najemcy, powiedz nam które.",
    ],
    [
      "Sprzątanie po opróżnieniu",
      "Sprzątamy pusty lokal, a przy starych plamach pomaga [specjalistyczne doczyszczanie](/specjalistyczne-doczyszczanie).",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Opróżnianie mieszkań w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  teksty: [
    "Opróżniamy lokale komunalne i prywatne, także w Rudzie Śląskiej, Rybniku i Tarnowskich Górach.",
    "Sprawdź, czy działa winda. Jeździmy też do Tychów i Dąbrowy Górniczej.",
    "Kończy się najem? Podaj datę oddania kluczy. Przyjeżdżamy też do Oleśnicy i Siechnic.",
    "Opróżniamy też domy w Rabce-Zdroju i Białym Dunajcu.",
  ],
  dalej: "Przyjmujemy zlecenia [z całej Polski](/cala-polska).",
};
