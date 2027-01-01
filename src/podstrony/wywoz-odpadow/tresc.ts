import { opinia, type TrescMiast, type TrescPrac } from "../CzesciGrup";

export const opiniaNaStart = opinia("Agnieszka", "Katowice");

export const prace: TrescPrac = {
  naglowek: "Jakie stare meble i gabaryty zabieramy",
  tlo: "czern",
  uklad: "wiersze",
  prace: [
    { nazwa: "Wywóz starych mebli", opis: "Szafy, kanapy, łóżka i stoły, także [po zalaniu](/sprzatanie-po-zalaniu) i [po pożarze](/sprzatanie-po-pozarze). Opróżnij je przed naszym przyjazdem." },
    { nazwa: "Wywóz odpadów wielkogabarytowych", opis: "Regały, drzwi, rowery i wózki z piwnicy, strychu i garażu." },
    { nazwa: "Materace i dywany", opis: "O materacu, na którym są [pluskwy](/dezynsekcja), powiedz od razu. Trzeba go szczelnie owinąć." },
    { nazwa: "Gruz, farby i inne odpady", opis: "Je też zabieramy. Powiedz przez telefon, ile ich jest, żebyśmy wiedzieli, czym przyjechać." },
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Wywóz mebli w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "zielen",
  teksty: [
    "Gabaryty wywozimy tu także na podstawie umowy. Zadzwoń również z Knurowa, Zabrza i Bytomia.",
    "Sprawdź, jak blisko klatki stanie auto. Jeździmy też do Chorzowa i Mysłowic.",
    "W kamienicy zmierz bramę na podwórko. Jeździmy też do Długołęki i Brzegu Dolnego.",
    "Zabieramy też łóżka z pensjonatów. Zadzwoń także z Białki Tatrzańskiej i Kościeliska.",
  ],
  dalej: "Zlecenia mamy [z różnych stron Polski](/cala-polska).",
};
