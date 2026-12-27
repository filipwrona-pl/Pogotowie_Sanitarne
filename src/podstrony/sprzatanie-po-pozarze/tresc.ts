import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Kasia", "Warszawa");

export const opinie: TrescOpinii = {
  naglowek: "Opinie o naszym sprzątaniu",
  tlo: "czern",
  uklad: "obok",
  duza: opinia("Agnieszka", "Katowice"),
  male: [opinia("Alicja", "Piotrków Trybunalski"), opinia("Ewa", "Chorzów")],
};

export const wiecej: TrescUslugi = {
  naglowek: "Mieszkanie, piwnica, garaż: co robimy po pożarze",
  tlo: "zielen",
  uklad: "kolumny",
  czesci: [
    [
      "Usuwanie sadzy ze ścian i sufitu",
      "Sadzę zbieramy najpierw na sucho, żeby nie wetrzeć jej w farbę, a potem myjemy powierzchnię. Jeśli nalot wszedł głęboko, ścianę po czyszczeniu zwykle trzeba jeszcze pomalować. Stary, tłusty osad w kuchni usuwamy przy [doczyszczaniu](/specjalistyczne-doczyszczanie).",
    ],
    [
      "Usuwanie zapachu spalenizny z mieszkania",
      "Spaleniznę czuć tak długo, jak w mieszkaniu leży sadza i nadpalone rzeczy. Dlatego czyścimy też szuflady, górę szaf i kratki, a [ozonowanie](/ozonowanie-i-dezodoryzacja) zostawiamy na koniec.",
    ],
    [
      "Pożar w piwnicy lub garażu",
      "Dym z piwnicy idzie klatką do góry i osiada w mieszkaniach nad nią. Powiedz, co się paliło. Opony, farby i tworzywa zostawiają tłusty osad, który czyści się dłużej niż popiół z drewna.",
    ],
    [
      "Woda po gaszeniu",
      "Po akcji straży na podłodze stoi woda z popiołem i z każdą godziną wchodzi głębiej w panele i strop. Zbieramy ją razem z resztkami i myjemy podłogę, tak jak przy [sprzątaniu po zalaniu](/sprzatanie-po-zalaniu).",
    ],
    [
      "Wywóz spalonych mebli",
      "Kanapy, szafki i zniszczony sprzęt wynosimy, gdy ubezpieczyciel skończy oględziny. Jeśli do wyniesienia jest wszystko, łączymy to z [opróżnieniem mieszkania](/oproznianie-mieszkan-i-pustostanow).",
    ],
    [
      "Co zostaje do remontu",
      "My sprzątamy, usuwamy sadzę i zapach. Tynkowanie, malowanie i naprawę instalacji robi później ekipa remontowa, która wchodzi już do czystych pomieszczeń.",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Sprzątanie po pożarze w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  teksty: [
    "Zaczynamy od pokoju, w którym się paliło, i sprawdzamy resztę mieszkania. Jeździmy też do Rudy Śląskiej, Zabrza i Tarnowskich Gór.",
    "W bloku dym brudzi też mieszkania sąsiadów, więc możecie zadzwonić wspólnie. Dojeżdżamy do Siemianowic Śląskich, Sosnowca i Tychów.",
    "W kamienicy dym łatwo przechodzi między piętrami. Sprzątamy również w Oleśnicy, Długołęce i Brzegu Dolnym.",
    "W drewnianym domu zapach siedzi w belkach i boazerii. Przyjeżdżamy też do Czarnego Dunajca, Poronina i Nowego Targu.",
  ],
  dalej: "Paliło się w innej miejscowości? Też zadzwoń, zlecenia przyjmujemy [z całego kraju](/cala-polska).",
};
