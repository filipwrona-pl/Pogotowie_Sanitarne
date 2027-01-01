import type { Podstrona } from "../typy";

export const uslugiDdd: Podstrona = {
  slug: "uslugi-ddd",
  nazwa: "Usługi DDD",
  tytul: "Usługi DDD: dezynfekcja, dezynsekcja, deratyzacja",
  opis: "Dezynfekcja, dezynsekcja, deratyzacja i ozonowanie mieszkań i budynków. Gliwice, Katowice, Wrocław, Zakopane i okolice. Tel. 508 924 141.",
  h1: "Usługi DDD dla mieszkań i budynków",
  hasla: [
    "Dezynfekcja mieszkań i budynków",
    "Dezynsekcja i zwalczanie owadów",
    "Deratyzacja i zwalczanie gryzoni",
    "Ozonowanie i likwidacja zapachów",
  ],
  pytania: {
    naglowek: "Pytania o usługi DDD",
    lista: [
      {
        pytanie: "Co oznacza skrót DDD?",
        odpowiedz: "To pierwsze litery trzech słów: dezynfekcja, dezynsekcja i deratyzacja.",
      },
      {
        pytanie: "Znalazłem w domu odchody. To owady czy gryzonie?",
        odpowiedz:
          "Małe ciemne kropki na materacu i pościeli mogą być śladem pluskiew. Ziarenka wielkości ryżu, w szafce albo przy ścianie, zostawiają zwykle myszy.",
        usluga: "deratyzacja",
      },
      {
        pytanie: "Co najpierw: dezynsekcja, sprzątanie czy dezynfekcja?",
        odpowiedz: "Najpierw pozbywamy się szkodników, potem sprzątamy, a na końcu dezynfekujemy.",
      },
      {
        pytanie: "Czy ozonowanie wystarczy na pluskwy albo myszy?",
        odpowiedz:
          "Nie. Ozonujemy po to, żeby usunąć zapach. Na owady robimy dezynsekcję, a na gryzonie deratyzację.",
        usluga: "ozonowanie-i-dezodoryzacja",
      },
      {
        pytanie: "Od czego zależy cena usług DDD?",
        odpowiedz: "Od metrażu, rodzaju szkodnika lub zabrudzenia i liczby zabiegów. Zapytamy o to przez telefon.",
      },
    ],
  },
};
