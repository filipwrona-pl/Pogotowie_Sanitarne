import { opinia, type TrescMiast, type TrescPrac, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Wojtek", "Katowice");

export const prace: TrescPrac = {
  naglowek: "Co robimy w mieszkaniu po zbieraczu",
  tlo: "jasne",
  uklad: "wiersze",
  prace: [
    { nazwa: "Sprzątanie mieszkań po zbieraczach", opis: "Wynosimy nagromadzone rzeczy i odpady, potem myjemy pokoje." },
    { nazwa: "Sprzątanie mieszkań zaniedbanych", opis: "Gruntownie czyścimy i dezynfekujemy pomieszczenia po wieloletnich zaniedbaniach." },
    { nazwa: "Opróżnianie mieszkań po zbieraczach", opis: "Opróżniamy też piwnicę, balkon i garaż.", slug: "oproznianie-mieszkan-i-pustostanow" },
    { nazwa: "Opróżnianie mieszkań zaniedbanych", opis: "Stare meble i sprzęty wywozimy.", slug: "wywoz-odpadow" },
    { nazwa: "Neutralizacja zapachów w pomieszczeniach zaniedbanych", opis: "Zapach, który zostaje po umyciu, usuwamy ozonowaniem.", slug: "ozonowanie-i-dezodoryzacja" },
  ],
};

export const wiecej: TrescUslugi = {
  naglowek: "Sprzątanie mieszkań|zaniedbanych i zagraconych",
  tlo: "czern",
  uklad: "obok",
  czesci: [
    [
      "Opróżnianie mieszkania po zbieraczu",
      "Dokumenty, pieniądze i pamiątki odkładamy. Resztę wynosimy i wywozimy.",
    ],
    [
      "Gruntowne czyszczenie i dezynfekcja",
      "Gdy pokoje są puste, czyścimy je i [dezynfekujemy](/dezynfekcja). Najtrudniejsze miejsca [doczyszczamy](/specjalistyczne-doczyszczanie).",
    ],
    [
      "Neutralizacja nieprzyjemnych zapachów",
      "Duża część zapachu znika razem z odpadami i wilgotnymi tkaninami.",
    ],
    [
      "Zakres dobrany do mieszkania",
      "Zależy od stopnia zanieczyszczenia i stanu pomieszczeń. Jeśli ktoś w nim zmarł, zaczynamy od [sprzątania po zgonie](/sprzatanie-po-zgonie).",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Sprzątanie po zbieraczach w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  akapit:
    "Przyjeżdżamy do [Gliwic](/gliwice), [Katowic](/katowice), [Wrocławia](/wroclaw), [Zakopanego](/zakopane) i okolicznych miejscowości. Powiedz od razu, które to piętro i czy jest winda.",
  dalej: "Dojeżdżamy też [w inne części Polski](/cala-polska).",
};
