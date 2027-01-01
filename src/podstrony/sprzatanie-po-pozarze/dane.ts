import type { Podstrona } from "../typy";

export const sprzataniePoPozarze: Podstrona = {
  slug: "sprzatanie-po-pozarze",
  nazwa: "Sprzątanie po pożarach",
  tytul: "Sprzątanie po pożarze, usuwanie sadzy | Pogotowie Sanitarne",
  opis: "Sprzątanie po pożarze: usuwanie sadzy, zapachu i spalonych rzeczy. Gliwice, Katowice, Wrocław, Zakopane i okolice. Pogotowie Sanitarne, tel. 508 924 141.",
  h1: "Sprzątanie po pożarze i usuwanie sadzy",
  hasla: [
    "Sprzątanie po pożarach",
    "Czyszczenie mieszkań po pożarach",
    "Usuwanie zapachów po pożarach",
  ],
  sytuacja: "Był pożar",
  pytania: {
    naglowek: "Pytania o sprzątanie po pożarze",
    lista: [
      {
        pytanie: "Ile kosztuje sprzątanie mieszkania po pożarze?",
        odpowiedz:
          "To zależy od liczby pokojów z sadzą i ilości rzeczy do wywiezienia. Zadzwoń i opisz mieszkanie, a podamy wycenę.",
      },
      {
        pytanie: "Czy da się usunąć zapach spalenizny z mieszkania?",
        odpowiedz:
          "Najpierw trzeba usunąć sadzę i spalone rzeczy, bo to z nich czuć dym. Jeśli zapach zostaje, ozonujemy pomieszczenie.",
        usluga: "ozonowanie-i-dezodoryzacja",
      },
      {
        pytanie: "Czy sprzątacie po małym pożarze w kuchni?",
        odpowiedz: "Tak. Nawet po spalonym garnku tłusta sadza potrafi osiąść w całej kuchni i w przedpokoju.",
      },
      {
        pytanie: "Czy zabieracie spalone meble i sprzęty?",
        odpowiedz: "Tak. Wcześniej zrób im zdjęcia i zapytaj ubezpieczyciela, czy nie chce ich obejrzeć.",
        usluga: "wywoz-odpadow",
      },
      {
        pytanie: "Kto odpowiada za sprzątanie klatki po pożarze mieszkania?",
        odpowiedz:
          "Klatka to część wspólna, więc zgłoś to zarządcy albo wspólnocie. Budynek może mieć własną polisę.",
      },
    ],
  },
};
