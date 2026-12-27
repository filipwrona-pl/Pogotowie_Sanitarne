import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Ewa", "Chorzów");

export const opinie: TrescOpinii = {
  naglowek: "Opinia po montażu siatki i inne z Fixly",
  tlo: "czern",
  uklad: "obok",
  duza: opinia("Józek", "Katowice"),
  male: [opinia("Agnieszka", "Katowice"), opinia("Kasia", "Warszawa")],
};

export const wiecej: TrescUslugi = {
  naglowek: "Siatki na balkon, kolce i sprzątanie po gołębiach",
  tlo: "zielen",
  uklad: "kolumny",
  czesci: [
    [
      "Montaż siatki na balkon",
      "Siatka zakrywa całe otwarcie balkonu, więc gołąb nie ma którędy wlecieć, a z ulicy prawie jej nie widać. We wspólnocie zapytaj wcześniej, czy regulamin określa jej kolor.",
    ],
    [
      "Montaż kolców na gołębie",
      "Kolce pasują na wąskie miejsca: parapety, gzymsy, attyki i szyldy. Ptak nie może tam wygodnie usiąść. Długość policz w metrach, od krawędzi do krawędzi. Przy okazji możemy zrobić [czyszczenie rynien](/czyszczenie-rynien), jeśli ptaki naniosły tam gałązek.",
    ],
    [
      "Osiatkowanie budynku",
      "Wnęki, świetliki i podwórka kamienic osłaniamy większą siatką. Mocuje się ją do elewacji, czyli części wspólnej, dlatego takie [prace w budynku](/budynki-i-wspolnoty) zleca zwykle zarządca.",
    ],
    [
      "Czyszczenie z odchodów gołębi",
      "Możesz zamówić samo sprzątanie, bez montażu. Zbieramy odchody i pióra z balkonu, parapetu albo strychu, myjemy i robimy [dezynfekcję](/dezynfekcja).",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Siatki i kolce na gołębie w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  teksty: [
    "Zabezpieczamy balkony, strychy i elewacje, także w Zabrzu, Bytomiu i Pyskowicach.",
    "Stąd jest opinia Józka o czyszczeniu balkonu i montażu siatki. Dojeżdżamy do Sosnowca, Chorzowa i Mikołowa.",
    "Na kamienicach gołębie siadają głównie na gzymsach i nad oknami. Przyjeżdżamy też do Oławy i Kątów Wrocławskich.",
    "Miejsce na kolce i siatkę wybieramy z myślą o śniegu, który zsuwa się z dachu. Jeździmy też do Nowego Targu i Poronina.",
  ],
  dalej: "Gołębie dokuczają też w innych miastach. Zadzwoń, montujemy siatki i kolce [w całej Polsce](/cala-polska).",
};
