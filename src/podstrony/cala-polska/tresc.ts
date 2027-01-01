import { type TrescMiast, type TrescPrac } from "../CzesciGrup";

export const prace: TrescPrac = {
  naglowek: "Jak zlecić sprzątanie w innym mieście",
  tlo: "jasne",
  uklad: "wiersze",
  prace: [
    {
      nazwa: "Sprzątanie po zgonie w całej Polsce",
      opis: "Sprzątamy, dezynfekujemy i usuwamy zapach. Powiedz, kto odda nam klucze.",
      slug: "sprzatanie-po-zgonie",
    },
    {
      nazwa: "Sprzątanie po zalaniu w całej Polsce",
      opis: "Zbieramy wodę i myjemy pomieszczenia. Powiedz, czy to były ścieki.",
      slug: "sprzatanie-po-zalaniu",
    },
    {
      nazwa: "Sprzątanie po pożarze w całej Polsce",
      opis: "Usuwamy sadzę i zapach spalenizny. Podaj metraż mieszkania.",
      slug: "sprzatanie-po-pozarze",
    },
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Sprzątanie w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "zielen",
  teksty: [
    "Tu mamy siedzibę. Przyjeżdżamy też do Zabrza, Bytomia, Rudy Śląskiej i Rybnika.",
    "Przyjeżdżamy do mieszkań i budynków komunalnych. Obsługujemy też Chorzów, Sosnowiec i Tychy.",
    "Dojeżdżamy na oba brzegi Odry oraz do Oleśnicy, Oławy i Trzebnicy.",
    "Przyjeżdżamy na całe Podhale, od Rabki-Zdroju po Kościelisko.",
  ],
  dalej: "Twojego miasta tu nie ma? [Zadzwoń albo napisz](/kontakt) i podaj miejscowość.",
};
