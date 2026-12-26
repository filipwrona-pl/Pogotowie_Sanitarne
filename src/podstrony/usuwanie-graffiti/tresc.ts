import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Ewa", "Chorzów");

export const opinie: TrescOpinii = {
  naglowek: "Opinie po pracach przy elewacjach i w domach",
  duza: opinia("Józek", "Katowice"),
  male: [opinia("Wojtek", "Katowice"), opinia("Alicja", "Piotrków Trybunalski")],
  tlo: "mieta",
  uklad: "szeroki",
};

export const wiecej: TrescUslugi = {
  naglowek: "Czyszczenie elewacji z graffiti na różnych budynkach",
  tlo: "mieta",
  uklad: "wiersze",
  czesci: [
    [
      "Blok i wspólnota",
      "Zrób zdjęcia wszystkich ścian, także garaży i wiaty śmietnikowej. Łatwiej ustalić jedną cenę i jeden przyjazd niż wzywać nas do każdego napisu osobno.",
    ],
    [
      "Kamienica",
      "Na jednej ścianie bywa tynk, cegła i kamienny cokół, a każde z nich czyści się inaczej. Dlatego przy starych elewacjach prosimy o zdjęcia każdego z tych miejsc.",
    ],
    [
      "Sklep i lokal usługowy",
      "Napis na rolecie, drzwiach albo witrynie widzą wszyscy klienci. Podaj materiał i godziny otwarcia. Szybę umyjemy szybciej niż surowy mur.",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Usuwanie graffiti w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  uklad: "kolumny",
  teksty: [
    "Czyścimy elewacje bloków, kamienic i sklepów, także w Bytomiu, Zabrzu i Rudzie Śląskiej.",
    "W przejściach i na parterach napisy lubią wracać, więc sfotografuj też sąsiednie ściany. Jeździmy do Chorzowa i Sosnowca.",
    "Zanim zlecisz czyszczenie kamienicy, sprawdź, czy jest w rejestrze zabytków. Zlecenia bierzemy też w Oławie i Trzebnicy.",
    "Na drewnianej elewacji zadzwoń jak najszybciej, bo farba wchodzi w słoje. Dojeżdżamy do Nowego Targu i Rabki-Zdroju.",
  ],
  dalej: "Napis jest na budynku w innym mieście? Wyślij zdjęcia, jeździmy [po całej Polsce](/cala-polska).",
};
