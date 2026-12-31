import type { Podstrona } from "../typy";

export const sprzataniePoPozarze: Podstrona = {
  slug: "sprzatanie-po-pozarze",
  nazwa: "Sprzątanie po pożarze",
  tytul: "Sprzątanie po pożarze, usuwanie sadzy | Pogotowie Sanitarne",
  opis: "Sprzątanie po pożarze: usuwanie sadzy, zapachu i spalonych rzeczy. Gliwice, Katowice, Wrocław, Zakopane i okolice. Pogotowie Sanitarne, tel. 508 924 141.",
  h1: "Sprzątanie po pożarze i usuwanie sadzy",
  hasla: [
    "Sprzątanie po pożarze",
    "Sprzątanie mieszkania po pożarze",
    "Usuwanie sadzy",
    "Usuwanie zapachu spalenizny",
    "Wywóz spalonych rzeczy",
  ],
  sytuacja: "Był pożar",
  pytania: {
    naglowek: "Pytania o sprzątanie po pożarze",
    lista: [
      {
        pytanie: "Ile kosztuje sprzątanie mieszkania po pożarze?",
        odpowiedz:
          "Cena zależy od liczby pokojów z sadzą, od tego, co się paliło, i od ilości rzeczy do wywiezienia. Zadzwoń i opisz mieszkanie, a podamy wycenę.",
      },
      {
        pytanie: "Czy da się usunąć zapach spalenizny z mieszkania?",
        odpowiedz:
          "Najpierw trzeba usunąć sadzę i spalone rzeczy, bo to z nich czuć dym. Jeśli po sprzątaniu zapach nie schodzi, ozonujemy pomieszczenie.",
        usluga: "ozonowanie-i-dezodoryzacja",
      },
      {
        pytanie: "Czy sprzątacie po małym pożarze w kuchni?",
        odpowiedz:
          "Tak. Od jednego garnka albo okapu tłusta sadza potrafi osiąść w całej kuchni i w przedpokoju. Powiedz przez telefon, gdzie ją widać.",
      },
      {
        pytanie: "Czy zabieracie spalone meble i sprzęty?",
        odpowiedz:
          "Tak, możemy wynieść je z mieszkania i wywieźć. Wcześniej zrób im zdjęcia i upewnij się, że ubezpieczyciel nie chce ich obejrzeć.",
        usluga: "wywoz-odpadow",
      },
      {
        pytanie: "Czy po pożarze trzeba skuwać tynk?",
        odpowiedz:
          "Czasem tak, ale najlepiej zdecydować o tym po usunięciu sadzy, gdy widać całą ścianę. Popękany albo odstający tynk pokaż fachowcowi od remontu.",
      },
      {
        pytanie: "Kto odpowiada za sprzątanie klatki po pożarze mieszkania?",
        odpowiedz:
          "Klatka to część wspólna, więc zacznij od zarządcy albo wspólnoty. Budynek może mieć własną polisę, osobną od Twojej.",
      },
    ],
  },
};
