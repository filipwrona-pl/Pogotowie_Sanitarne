import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opinie: TrescOpinii = {
  naglowek: "Opinie klientów z Katowic",
  duza: opinia("Wojtek", "Katowice"),
  male: [opinia("Józek", "Katowice"), opinia("Aneta", "Katowice")],
  tlo: "mieta",
  uklad: "karta",
};

export const wiecej: TrescUslugi = {
  naglowek: "Jak zlecić sprzątanie w innym mieście",
  tlo: "jasne",
  uklad: "wiersze",
  bezGory: true,
  czesci: [
    [
      "Sprzątanie po zgonie w całej Polsce",
      "Powiedz, kiedy odnaleziono zmarłego i czy mieszkanie zostało już zwolnione przez policję. Jeśli nie możesz przyjechać, wskaż osobę, która odda nam klucze. Szczegóły są na stronie [sprzątanie po zgonie](/sprzatanie-po-zgonie).",
    ],
    [
      "Sprzątanie po zalaniu w całej Polsce",
      "Zanim ruszymy w trasę, ktoś na miejscu musi zatrzymać wodę i wyłączyć prąd, o ile może to zrobić bezpiecznie. Podaj, ile pomieszczeń zalało i czy były to ścieki. Dalej przeczytasz, jak wygląda [sprzątanie po zalaniu](/sprzatanie-po-zalaniu).",
    ],
    [
      "Sprzątanie po pożarze w całej Polsce",
      "Przygotuj metraż i informację, które pokoje się paliły, a do których wszedł tylko dym. Na tej podstawie dobierzemy ludzi i sprzęt do [sprzątania po pożarze](/sprzatanie-po-pozarze).",
    ],
    [
      "Sprzątanie z ubezpieczenia w całej Polsce",
      "Szkodę zgłosisz przez telefon albo internet, więc nie musisz w tym celu jechać na miejsce. Gdy ubezpieczyciel pozwoli sprzątać, umówimy termin. Zobacz kolejne kroki przy [sprzątaniu z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Sprzątanie w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  uklad: "kolumny",
  bezGory: true,
  teksty: [
    "Tu mamy siedzibę. Przyjeżdżamy też do Zabrza, Bytomia, Rudy Śląskiej i Rybnika.",
    "Stąd pochodzi kilka opinii na tej stronie. Obsługujemy też Chorzów, Sosnowiec i Tychy.",
    "Dojeżdżamy na oba brzegi Odry oraz do Oleśnicy, Oławy i Trzebnicy.",
    "Przyjeżdżamy na całe Podhale, od Rabki-Zdroju po Kościelisko.",
  ],
  dalej: "Twojego miasta tu nie ma? [Zadzwoń albo napisz](/kontakt) i podaj miejscowość.",
};
