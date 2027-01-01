import { opinia, type TrescMiast, type TrescOpinii, type TrescPrac, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Agnieszka", "Jastrzębie-Zdrój");

export const opinie: TrescOpinii = {
  naglowek: "Opinie po dezynsekcji",
  tlo: "zielen",
  uklad: "szeroki",
  duza: opinia("Jola", "Bytom"),
  male: [opinia("Bartłomiej", "Przemyśl")],
};

export const prace: TrescPrac = {
  naglowek: "Jakie owady zwalczamy i gdzie",
  tlo: "zielen",
  uklad: "kolumny",
  prace: [
    { nazwa: "Usuwanie pluskiew", opis: "Z łóżek, mebli i szpar w podłodze." },
    { nazwa: "Zwalczanie prusaków", opis: "Najczęściej w kuchni i łazience." },
    { nazwa: "Zwalczanie karaluchów", opis: "W piwnicach, na parterach i przy rurach." },
    { nazwa: "Zwalczanie pcheł", opis: "Także po zwierzętach domowych i dzikich kotach." },
    { nazwa: "Zwalczanie rybików", opis: "W wilgotnych łazienkach i toaletach." },
    { nazwa: "Zwalczanie mrówek", opis: "W domach i w blokach." },
    { nazwa: "Dezynsekcja mieszkań", opis: "W domach, blokach i hotelach." },
    { nazwa: "Dezynsekcja budynków", opis: "Całe piony i części wspólne." },
    { nazwa: "Dezynsekcja pomieszczeń gospodarczych", opis: "Piwnice, komórki i garaże." },
    { nazwa: "Zwalczanie szkodników w budynkach mieszkalnych", opis: "Na myszy i szczury robimy [deratyzację](/deratyzacja)." },
    { nazwa: "Kontrola obecności szkodników", opis: "Sprawdzamy, czy i gdzie są." },
    { nazwa: "Monitoring owadów", opis: "Stała kontrola, żeby zauważyć je wcześnie." },
  ],
};

export const wiecej: TrescUslugi = {
  naglowek: "Odpluskwianie i zwalczanie innych owadów",
  tlo: "czern",
  uklad: "kolumny",
  czesci: [
    [
      "Odpluskwianie mieszkań, domów i hoteli",
      "Sprawdzamy, jak bardzo pluskwy się rozeszły, dobieramy metodę i robimy zabieg specjalistycznymi preparatami.",
    ],
    [
      "Prusaki i karaluchy w bloku",
      "Gdy owady są w całym pionie, zabieg w jednej kuchni pomaga na krótko. Lepiej zamówić dezynsekcję przez [wspólnotę](/budynki-i-wspolnoty).",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Dezynsekcja w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "zielen",
  teksty: [
    "Przyjeżdżamy też do Zabrza i Knurowa. W Bytomiu robiliśmy już dezynsekcję.",
    "Przyjeżdżamy też do Sosnowca, Chorzowa i Dąbrowy Górniczej.",
    "Także w wynajmowanych mieszkaniach. Jeździmy też do Oleśnicy i Długołęki.",
    "Także w pensjonatach i hotelach. Dojeżdżamy do Kościeliska i Białego Dunajca.",
  ],
  dalej: "Owady masz w innym mieście? Jeździmy [po całej Polsce](/cala-polska).",
};
