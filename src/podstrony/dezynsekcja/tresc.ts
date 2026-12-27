import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Agnieszka", "Jastrzębie-Zdrój");

export const opinie: TrescOpinii = {
  naglowek: "Opinie o zwalczaniu szkodników",
  tlo: "zielen",
  uklad: "szeroki",
  duza: opinia("Jola", "Bytom"),
  male: [opinia("Bartłomiej", "Przemyśl"), opinia("Alicja", "Piotrków Trybunalski")],
};

export const wiecej: TrescUslugi = {
  naglowek: "Pluskwy, prusaki i pchły: od czego zacząć",
  tlo: "czern",
  uklad: "kolumny",
  czesci: [
    [
      "Pluskwy w mieszkaniu",
      "Oprócz ugryzień szukaj ciemnych kropek na materacu i listwach łóżka. Zadzwoń, zanim zaczniesz wynosić meble. Pluskwy siedzą też w listwach przypodłogowych, gniazdkach i za tapetą, więc sprawdza się cały pokój.",
    ],
    [
      "Prusaki i karaluchy w bloku",
      "Wchodzą wzdłuż rur albo przyjeżdżają ze sprzętem i kartonami. Zabieg w jednej kuchni pomaga na krótko, jeśli owady są w całym pionie, dlatego dezynsekcję budynku najlepiej zamówić przez [wspólnotę](/budynki-i-wspolnoty).",
    ],
    [
      "Pchły w domu i w piwnicy",
      "Do piwnic trafiają zwykle z dzikimi kotami, a do mieszkań na sierści psa lub kota. Zajmujemy się też komórkami, garażami i pomieszczeniami gospodarczymi.",
    ],
    [
      "Rybiki i mrówki",
      "Rybiki lubią wilgoć, więc oprócz zabiegu trzeba znaleźć jej źródło. Przy mrówkach liczy się miejsce, z którego wychodzą. Zrób zdjęcie ich ścieżki, przyda się w rozmowie.",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Dezynsekcja w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "zielen",
  teksty: [
    "Pluskwy, prusaki i pchły zwalczamy też w Zabrzu, Knurowie i Bytomiu. Z Bytomia jest najdłuższa z cytowanych opinii.",
    "W wieżowcu zapytaj sąsiadów z pionu, czy też mają owady. Przyjeżdżamy do Sosnowca, Chorzowa i Dąbrowy Górniczej.",
    "Wynajmujesz pokój albo mieszkanie? Powiedz o owadach właścicielowi od razu. Jeździmy też do Oleśnicy i Długołęki.",
    "Pluskwy przyjeżdżają czasem w bagażu gości, dlatego w pensjonacie sprawdź też sąsiednie pokoje. Dojeżdżamy do Kościeliska i Białego Dunajca.",
  ],
  dalej: "Owady masz w innym mieście? Opinie o dezynsekcji mamy też z Przemyśla i Jastrzębia-Zdroju, bo jeździmy [po całej Polsce](/cala-polska).",
};
