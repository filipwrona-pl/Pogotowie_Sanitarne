import { opinia, type TrescMiast, type TrescOpinii, type TrescPrac, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Aneta", "Katowice");

export const opinie: TrescOpinii = {
  naglowek: "Opinia po deratyzacji",
  tlo: "jasne",
  uklad: "obok",
  duza: opinia("Alicja", "Piotrków Trybunalski"),
  male: [],
};

export const prace: TrescPrac = {
  naglowek: "Gdzie zwalczamy myszy i szczury",
  tlo: "zielen",
  uklad: "kolumny",
  prace: [
    { nazwa: "Zwalczanie myszy", opis: "W mieszkaniach, domach i na strychach." },
    { nazwa: "Zwalczanie szczurów", opis: "W piwnicach, na podwórkach i w firmach." },
    { nazwa: "Deratyzacja mieszkań", opis: "W domach i w blokach." },
    { nazwa: "Deratyzacja piwnic", opis: "Także w komórkach lokatorskich." },
    { nazwa: "Deratyzacja budynków", opis: "Od piwnicy po strych." },
    { nazwa: "Deratyzacja wspólnot mieszkaniowych", opis: "Jedno zlecenie na wszystkie klatki." },
    { nazwa: "Deratyzacja obiektów przemysłowych", opis: "Hale, magazyny i lokale użytkowe." },
    { nazwa: "Zwalczanie gryzoni na terenach zewnętrznych", opis: "Przy śmietnikach i wokół budynków." },
    { nazwa: "Monitoring obecności gryzoni", opis: "Regularnie sprawdzamy, czy nie wróciły." },
    { nazwa: "Kontrola stacji deratyzacyjnych", opis: "Także tych, które już u Was stoją." },
  ],
};

export const wiecej: TrescUslugi = {
  naglowek: "Zwalczanie myszy i szczurów w domu, bloku i firmie",
  tlo: "zielen",
  uklad: "wiersze",
  czesci: [
    [
      "Szczury i myszy to problem sanitarny",
      "Niszczą instalacje, wyposażenie i żywność. Mogą też przenosić drobnoustroje chorobotwórcze.",
    ],
    [
      "Metoda dobrana do budynku",
      "Sposób zwalczania gryzoni zależy od obiektu, skali problemu i warunków na miejscu.",
    ],
    [
      "Żeby gryzonie nie wróciły",
      "Pokazujemy miejsca, którymi mogą wchodzić, i mówimy, jak je zabezpieczyć.",
    ],
    [
      "Sprzątanie po gryzoniach",
      "Zbieramy odchody i gniazda, a miejsce [dezynfekujemy](/dezynfekcja). Sprzątamy też [po zalaniu](/sprzatanie-po-zalaniu), [po zgonie](/sprzatanie-po-zgonie) i [po pożarze](/sprzatanie-po-pozarze).",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Deratyzacja w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  teksty: [
    "Przyjeżdżamy też do Tarnowskich Gór, Pyskowic i Rudy Śląskiej.",
    "Robiliśmy tu już deratyzację. Przyjeżdżamy też do Mysłowic, Tychów i Siemianowic Śląskich.",
    "Jeździmy też do Kątów Wrocławskich i Sobótki.",
    "Dojeżdżamy też do Rabki-Zdroju i Czarnego Dunajca.",
  ],
  dalej: "Masz kilka punktów w różnych miastach? Pracujemy [w całej Polsce](/cala-polska).",
};
