import type { Podstrona } from "../typy";

export const sprzatanieZUbezpieczenia: Podstrona = {
  slug: "sprzatanie-z-ubezpieczenia",
  nazwa: "Sprzątanie z ubezpieczenia",
  tytul: "Sprzątanie z ubezpieczenia po zalaniu, pożarze i zgonie",
  opis: "Sprzątanie z ubezpieczenia po zalaniu, pożarze i zgonie: kiedy można zacząć. Gliwice, Katowice, Wrocław, Zakopane. Pogotowie Sanitarne, tel. 508 924 141.",
  h1: "Sprzątanie z ubezpieczenia po zalaniu, pożarze i zgonie",
  hasla: [
    "Sprzątanie z ubezpieczenia",
    "Sprzątanie po szkodzie",
    "Sprzątanie po zalaniu",
    "Sprzątanie po pożarze",
    "Sprzątanie po zgonie",
  ],
  pytania: {
    naglowek: "Pytania o sprzątanie z polisy",
    lista: [
      {
        pytanie: "Czy ubezpieczenie pokrywa sprzątanie po zalaniu?",
        odpowiedz:
          "Często tak, jeśli polisa obejmuje samo zalanie. Koszt sprzątania bywa jednak ograniczony do części odszkodowania, więc zapytaj o limit przed zleceniem.",
        usluga: "sprzatanie-po-zalaniu",
      },
      {
        pytanie: "Czy polisa mieszkaniowa obejmuje sprzątanie po zgonie?",
        odpowiedz:
          "Nie zawsze. Szukaj w OWU słów „dezynfekcja” i „sprzątanie”, także w części o pomocy domowej (assistance). Jeśli ich nie ma, zapytaj ubezpieczyciela i poproś o odpowiedź na piśmie.",
        usluga: "sprzatanie-po-zgonie",
      },
      {
        pytanie: "Czy ubezpieczyciel zapłaci za usunięcie sadzy i zapachu?",
        odpowiedz:
          "To zależy od umowy. W zgłoszeniu wymień osobno sadzę i zapach, także w pokojach, w których się nie paliło, bo dym mógł tam dojść.",
      },
      {
        pytanie: "Czy muszę czekać na rzeczoznawcę, żeby posprzątać?",
        odpowiedz:
          "Zapytaj o to przy zgłoszeniu. Wodę możesz zebrać od razu po zrobieniu zdjęć, bo masz obowiązek ograniczać szkodę. Resztę zostaw do czasu, aż ubezpieczyciel się zgodzi.",
      },
      {
        pytanie: "Co zrobić, gdy podczas sprzątania wyjdą nowe zniszczenia?",
        odpowiedz:
          "Zrób zdjęcia, zanim ktokolwiek je ruszy, i dopisz je do zgłoszenia pod tym samym numerem. Tak bywa na przykład z wodą pod panelami.",
      },
      {
        pytanie: "Co to jest likwidacja szkody?",
        odpowiedz:
          "Tak ubezpieczyciele nazywają całą sprawę po zgłoszeniu: oględziny, wycenę strat i decyzję o wypłacie. Samo sprzątanie to osobna usługa, którą zamawiasz u nas.",
      },
    ],
  },
};
