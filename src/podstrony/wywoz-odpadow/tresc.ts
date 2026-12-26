import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Agnieszka", "Katowice");

export const opinie: TrescOpinii = {
  naglowek: "Co klienci piszą o naszej pracy",
  duza: opinia("Wojtek", "Katowice"),
  male: [opinia("Alicja", "Piotrków Trybunalski"), opinia("Kasia", "Warszawa")],
  tlo: "mieta",
  uklad: "szeroki",
};

export const wiecej: TrescUslugi = {
  naglowek: "Jakie stare meble i gabaryty zabieramy",
  tlo: "jasne",
  uklad: "wiersze",
  czesci: [
    [
      "Meble z mieszkania",
      "Szafy, meblościanki, kanapy, łóżka, stoły i krzesła. Opróżnij je, zanim przyjedziemy, a szyby i lustra odłóż osobno, żeby nikt się nie skaleczył przy wynoszeniu.",
    ],
    [
      "Materace i dywany",
      "Dywan zwiń i zwiąż sznurkiem, bo na schodach łatwo się rozwija. O materacu, na którym są [pluskwy](/dezynsekcja), powiedz od razu. Trzeba go szczelnie owinąć, zanim wyjdzie na klatkę.",
    ],
    [
      "Gabaryty z piwnicy, strychu i garażu",
      "Stare regały, drzwi, rowery i wózki stoją tam często latami. Możesz dołączyć je do mebli z mieszkania. Gdy pomieszczenie jest pełne po sufit, zamów [opróżnianie](/oproznianie-mieszkan-i-pustostanow).",
    ],
    [
      "Czego nie zabieramy",
      "Gruz po remoncie musisz oddać gdzie indziej, tak samo farby, chemię i akumulatory. Te ostatnie przyjmie gminny punkt zbiórki, czyli PSZOK.",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Wywóz mebli w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  uklad: "kolumny",
  bezGory: true,
  teksty: [
    "Gabaryty wywozimy tu także na podstawie umowy. Zadzwoń również z Knurowa, Zabrza i Bytomia.",
    "Na osiedlu sprawdź, jak blisko klatki może stanąć auto. O wywóz możesz pytać też w Chorzowie i Mysłowicach.",
    "W kamienicy zmierz bramę, jeśli auto ma wjechać na podwórko. Przyjmujemy też zgłoszenia z Długołęki i Brzegu Dolnego.",
    "Wymieniasz łóżka w pensjonacie? Policz je i podaj piętra. Zadzwoń także z Białki Tatrzańskiej i Kościeliska.",
  ],
  dalej: "Meble stoją w innym mieście? Podaj miejscowość, a powiemy, czy przyjedziemy. Zlecenia mamy [z różnych stron Polski](/cala-polska).",
};
