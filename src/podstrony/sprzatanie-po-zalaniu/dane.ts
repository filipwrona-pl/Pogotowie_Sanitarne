import type { Podstrona } from "../typy";

export const sprzataniePoZalaniu: Podstrona = {
  slug: "sprzatanie-po-zalaniu",
  nazwa: "Sprzątanie po zalaniach",
  tytul: "Sprzątanie po zalaniu i dezynfekcja | Pogotowie Sanitarne",
  opis: "Sprzątanie po zalaniu mieszkania i piwnicy, dezynfekcja po ściekach. Gliwice, Katowice, Wrocław, Zakopane i okolice. Pogotowie Sanitarne, tel. 508 924 141.",
  h1: "Sprzątanie po zalaniu mieszkania i piwnicy",
  hasla: [
    "Sprzątanie po zalaniach",
    "Dezynfekcja pomieszczeń po zalaniach",
  ],
  sytuacja: "Zalało mieszkanie lub piwnicę",
  pytania: {
    naglowek: "Pytania o sprzątanie po zalaniu",
    lista: [
      {
        pytanie: "Ile kosztuje sprzątanie po zalaniu?",
        odpowiedz:
          "Cena zależy od powierzchni, rodzaju wody i liczby rzeczy do wywiezienia. Ustalimy ją po krótkiej rozmowie.",
      },
      {
        pytanie: "Jak szybko trzeba posprzątać po zalaniu?",
        odpowiedz: "Najlepiej tego samego dnia. Im dłużej woda stoi, tym głębiej wchodzi w ściany i meble.",
      },
      {
        pytanie: "Co da się uratować po zalaniu?",
        odpowiedz:
          "Zwykle płytki, szkło, metal i plastik. Meble z płyty, materace i kartony najczęściej są do wyrzucenia, a po ściekach także dywany i pościel.",
      },
      {
        pytanie: "Czy po czystej wodzie z kranu potrzebna jest dezynfekcja?",
        odpowiedz: "Zwykle nie, jeśli szybko ją zebrano. Warto ją zrobić, gdy woda stała dłużej albo przeszła przez strop.",
        usluga: "dezynfekcja",
      },
      {
        pytanie: "Czy muszę opróżnić piwnicę przed waszym przyjazdem?",
        odpowiedz: "Nie. Zrób zdjęcia i zabierz dokumenty, jeśli możesz bezpiecznie wejść. Resztę wyniesiemy.",
        usluga: "oproznianie-mieszkan-i-pustostanow",
      },
    ],
  },
};
