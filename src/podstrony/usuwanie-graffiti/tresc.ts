import { opinia, type TrescMiast, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Ewa", "Chorzów");

export const cytat = opinia("Józek", "Katowice");

export const wiecej: TrescUslugi = {
  naglowek: "Czyszczenie elewacji z graffiti na różnych budynkach",
  tlo: "zielen",
  uklad: "wiersze",
  czesci: [
    [
      "Blok i wspólnota",
      "Zrób zdjęcia wszystkich ścian, także garaży i wiaty śmietnikowej. Łatwiej ustalić jedną cenę i jeden przyjazd niż wzywać nas do każdego napisu osobno. Możesz dołączyć [inne prace w budynku](/budynki-i-wspolnoty).",
    ],
    [
      "Kamienica",
      "Na jednej ścianie bywa tynk, cegła i kamienny cokół, a każde z nich czyści się inaczej. Dlatego przy starych elewacjach prosimy o zdjęcia każdego z tych miejsc.",
    ],
    [
      "Sklep i lokal usługowy",
      "Napis na rolecie, drzwiach albo witrynie widzą wszyscy klienci. Podaj materiał i godziny otwarcia. Szybę umyjemy szybciej niż surowy mur, a przy okazji możemy [umyć pozostałe okna](/mycie-okien-nieotwieranych).",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Usuwanie graffiti w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  bezGory: true,
  teksty: [
    "Czyścimy elewacje bloków, kamienic i sklepów, także w Bytomiu, Zabrzu i Rudzie Śląskiej.",
    "W przejściach i na parterach napisy lubią wracać, więc sfotografuj też sąsiednie ściany. Jeździmy do Chorzowa i Sosnowca.",
    "Zanim zlecisz czyszczenie kamienicy, sprawdź, czy jest w rejestrze zabytków. Zlecenia bierzemy też w Oławie i Trzebnicy.",
    "Na drewnianej elewacji zadzwoń jak najszybciej, bo farba wchodzi w słoje. Dojeżdżamy do Nowego Targu i Rabki-Zdroju.",
  ],
  dalej: "Napis jest na budynku w innym mieście? Wyślij zdjęcia, jeździmy [po całej Polsce](/cala-polska).",
};
