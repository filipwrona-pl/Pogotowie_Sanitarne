import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Agnieszka", "Katowice");

export const opinie: TrescOpinii = {
  naglowek: "Opinie klientów z Fixly",
  tlo: "zielen",
  uklad: "szeroki",
  duza: opinia("Alicja", "Piotrków Trybunalski"),
  male: [opinia("Kasia", "Warszawa"), opinia("Józek", "Katowice")],
};

export const wiecej: TrescUslugi = {
  naglowek: "Sprzątanie po szkodzie: kto zgłasza i kiedy zacząć",
  tlo: "jasne",
  uklad: "kolumny",
  czesci: [
    [
      "Zalanie z OC sąsiada",
      "Woda przyszła z góry? Zapisz dane sąsiada i numer jego polisy, zrób zdjęcia sufitu, ścian i podłogi. Mieszkanie posprzątamy, gdy ubezpieczyciel pozwoli ruszyć mokre rzeczy.",
    ],
    [
      "Pożar i oględziny",
      "Rzeczoznawca chce zobaczyć, dokąd doszedł dym. Zostaw sadzę i spalone przedmioty, aż skończy. Potem usuwamy osad i zapach, a rzeczy wskazane do wyrzucenia wywozimy.",
    ],
    [
      "Mieszkanie wynajmowane",
      "Najemca ubezpiecza zwykle swoje rzeczy, a właściciel ściany i podłogi. Przy jednej szkodzie mogą więc być dwa zgłoszenia. Ustalcie między sobą, kto zamawia sprzątanie i na kogo ma być rachunek.",
    ],
    [
      "Piwnica, klatka i dach w bloku",
      "Części wspólne obejmuje zwykle polisa wspólnoty, a szkodę zgłasza zarządca. On też zamawia sprzątanie zalanej piwnicy albo pomieszczeń po pożarze.",
    ],
    [
      "Kiedy działać od razu",
      "Woda na podłodze niszczy dalej, a umowy zwykle wymagają, żebyś ograniczał straty. Zrób zdjęcia, zakręć zawór i zbierz tyle, ile możesz bezpiecznie. O resztę zapytaj ubezpieczyciela jeszcze tego samego dnia.",
    ],
    [
      "Od czego zależy cena",
      "Od powierzchni, zabrudzenia i ilości rzeczy do wywiezienia. Po zalaniu pytamy też, skąd wzięła się woda, a po pożarze, czy dym wszedł do szafek i na klatkę.",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Sprzątanie z ubezpieczenia w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  teksty: [
    "Po szkodach sprzątamy w całym mieście, a także w Bytomiu, Knurowie i Rudzie Śląskiej.",
    "Przez telefon powiedz, czy oględziny już były. Przyjeżdżamy również do Chorzowa, Jaworzna i Mikołowa.",
    "Wynajmujesz mieszkanie? Najpierw zapytaj właściciela o jego polisę. Jeździmy też do Sobótki, Oławy i Trzebnicy.",
    "Zalany dom wakacyjny zgłosisz ubezpieczycielowi z daleka, a sprzątanie ustalimy przez telefon. Dojeżdżamy do Białki Tatrzańskiej i Rabki-Zdroju.",
  ],
  dalej: "Szkoda jest w innym mieście? Sprawdź, jak wygląda [zlecenie z dowolnego miejsca w Polsce](/cala-polska).",
};
