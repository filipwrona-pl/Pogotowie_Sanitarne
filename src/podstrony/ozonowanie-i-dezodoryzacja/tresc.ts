import { type TrescPrac, type TrescUslugi } from "../CzesciGrup";

export const prace: TrescPrac = {
  naglowek: "Co ozonujemy i jakie zapachy usuwamy",
  tlo: "czern",
  uklad: "wiersze",
  prace: [
    { nazwa: "Ozonowanie mieszkań", opis: "Także po zakupie, gdy został zapach papierosów lub zwierząt." },
    { nazwa: "Ozonowanie pomieszczeń", opis: "Pojedyncze pokoje, piwnice i garaże." },
    { nazwa: "Ozonowanie budynków", opis: "Mieszkańców trzeba wcześniej uprzedzić, a na czas zabiegu zamknąć dostęp." },
    { nazwa: "Likwidacja nieprzyjemnych zapachów", opis: "Dym, spalenizna, stęchlizna i zapach po zmarłym." },
    { nazwa: "Dezodoryzacja pomieszczeń", opis: "Szukamy źródła zapachu, usuwamy je, a na końcu włączamy ozon." },
  ],
};

export const wiecej: TrescUslugi = {
  naglowek: "Ozonowanie i dezodoryzacja pomieszczeń",
  tlo: "jasne",
  uklad: "obok",
  czesci: [
    [
      "Zapach po zgonie, pożarze i zbieraczach",
      "Najpierw trzeba posprzątać [po zgonie](/sprzatanie-po-zgonie), [po pożarze](/sprzatanie-po-pozarze) albo [po zbieraczu](/sprzatanie-po-zbieraczach).",
    ],
    [
      "Mieszkanie po poprzednich właścicielach",
      "Ozonuj puste mieszkanie, po umyciu albo po [doczyszczaniu](/specjalistyczne-doczyszczanie), a przed wniesieniem własnych mebli.",
    ],
    [
      "Piwnice, garaże i budynki",
      "Podaj metraż, wysokość i liczbę wejść. Pomieszczenie musi dać się szczelnie zamknąć.",
    ],
    [
      "Ozonowanie a dezynfekcja",
      "Ozon nie usunie plam ani brudu. Po ściekach albo po zgonie potrzebna jest osobna [dezynfekcja](/dezynfekcja).",
    ],
    [
      "Ozonowanie w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
      "Przyjeżdżamy do [Gliwic](/gliwice), [Katowic](/katowice), [Wrocławia](/wroclaw), [Zakopanego](/zakopane) i okolicznych miejscowości, a także do [innych części Polski](/cala-polska).",
    ],
  ],
};
