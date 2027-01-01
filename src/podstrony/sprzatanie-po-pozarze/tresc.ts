import { opinia, type TrescMiast, type TrescPrac, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Wojtek", "Katowice");

export const prace: TrescPrac = {
  naglowek: "Jak sprzątamy po pożarze",
  tlo: "jasne",
  uklad: "obok",
  prace: [
    { nazwa: "Sprzątanie po pożarach", opis: "Wynosimy spalone rzeczy, a sadzę zbieramy najpierw na sucho." },
    { nazwa: "Czyszczenie mieszkań po pożarach", opis: "Czyścimy ściany, sufity, podłogi i meble, także w pokojach, do których doszedł tylko dym." },
    { nazwa: "Usuwanie zapachów po pożarach", opis: "Zapach usuwamy na końcu, na przykład ozonowaniem.", slug: "ozonowanie-i-dezodoryzacja" },
    { nazwa: "Wywóz starych mebli", opis: "Zabieramy też nadpalone sprzęty, dywany i materace.", slug: "wywoz-odpadow" },
    { nazwa: "Opróżnianie mieszkań", opis: "Opróżniamy lokal, żeby mogła wejść ekipa remontowa.", slug: "oproznianie-mieszkan-i-pustostanow" },
  ],
};

export const wiecej: TrescUslugi = {
  naglowek: "Jak sprzątamy pomieszczenia po pożarze",
  tlo: "jasne",
  uklad: "kolumny",
  czesci: [
    [
      "Usuwanie sadzy i osadów po dymie",
      "Sadza osiada na ścianach, sufitach, wyposażeniu i instalacjach. Stary, tłusty osad w kuchni usuwamy przy [doczyszczaniu](/specjalistyczne-doczyszczanie).",
    ],
    [
      "Usuwanie zapachu spalenizny",
      "Zapach trzyma się tak długo, jak w mieszkaniu leży sadza. Dlatego najpierw sprzątamy, potem go usuwamy.",
    ],
    [
      "Woda po gaszeniu i dezynfekcja",
      "Zbieramy wodę z popiołem i myjemy podłogę. Jeśli trzeba, powierzchnie też [dezynfekujemy](/dezynfekcja).",
    ],
    [
      "Przygotowanie do remontu",
      "Zakres prac dobieramy do zniszczeń i stanu technicznego pomieszczeń.",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Sprzątanie po pożarze w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "zielen",
  teksty: [
    "Jeździmy też do Rudy Śląskiej, Zabrza i Tarnowskich Gór.",
    "W bloku dym brudzi też mieszkania sąsiadów. Dojeżdżamy do Siemianowic Śląskich, Sosnowca i Tychów.",
    "Sprzątamy również w Oleśnicy, Długołęce i Brzegu Dolnym.",
    "W drewnianym domu zapach wchodzi w belki i boazerię. Przyjeżdżamy też do Czarnego Dunajca, Poronina i Nowego Targu.",
  ],
  dalej: "Zlecenia przyjmujemy też [z reszty kraju](/cala-polska).",
};
