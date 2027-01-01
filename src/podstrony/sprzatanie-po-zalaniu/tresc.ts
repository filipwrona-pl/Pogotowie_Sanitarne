import { opinia, type TrescMiast, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Agnieszka", "Katowice");

// Prace wchodzące w usługę: nazwa, krótki opis i podstrona ze szczegółami.
export const prace: { nazwa: string; opis: string; slug?: string }[] = [
  { nazwa: "Sprzątanie po zalaniach", opis: "Zbieramy wodę i szlam, myjemy podłogi i ściany." },
  { nazwa: "Dezynfekcja pomieszczeń po zalaniach", opis: "Po ściekach i brudnej wodzie.", slug: "dezynfekcja" },
  { nazwa: "Opróżnianie piwnic", opis: "Wynosimy mokre kartony, regały i sprzęty.", slug: "oproznianie-mieszkan-i-pustostanow" },
  { nazwa: "Wywóz starych mebli", opis: "Zabieramy też zniszczone dywany i materace.", slug: "wywoz-odpadow" },
  { nazwa: "Likwidacja nieprzyjemnych zapachów", opis: "Ozonujemy, gdy pomieszczenie jest już suche.", slug: "ozonowanie-i-dezodoryzacja" },
];

export const wiecej: TrescUslugi = {
  naglowek: "Zalana piwnica, garaż albo całe mieszkanie",
  tlo: "jasne",
  uklad: "kolumny",
  czesci: [
    [
      "Sprzątanie zalanej piwnicy",
      "Wynosimy mokre rzeczy, zbieramy wodę ze szlamem, a potem szorujemy posadzkę i ściany.",
    ],
    [
      "Sprzątanie po wybiciu kanalizacji",
      "Usuwamy ścieki, fekalia albo wylane szambo. Myjemy i dezynfekujemy wszystko, czego dotknęły.",
    ],
    [
      "Sprzątanie po powodzi i ulewie",
      "Zbieramy błoto z garaży i parterów. Zadzwoń, jak tylko woda opadnie, bo wyschnięte trudniej usunąć.",
    ],
    [
      "Zalanie od sąsiada",
      "Zrób zdjęcia dla ubezpieczyciela, zanim cokolwiek posprzątasz. Potem zajmiemy się sprzątaniem.",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Sprzątanie po zalaniu w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  teksty: [
    "Przyjeżdżamy też do Zabrza, Pyskowic i Mikołowa.",
    "Dezynfekowaliśmy tu pomieszczenia komunalne po ściekach. Dojeżdżamy do Mysłowic i Jaworzna.",
    "Dojeżdżamy też do Siechnic, Trzebnicy i Kątów Wrocławskich.",
    "Zadzwoń też z Bukowiny Tatrzańskiej, Białego Dunajca i Rabki-Zdroju.",
  ],
  dalej: "Pracujemy też [w całej Polsce](/cala-polska). Pod tym samym numerem zgłosisz sprzątanie [po pożarze](/sprzatanie-po-pozarze) i [po zgonie](/sprzatanie-po-zgonie).",
};
