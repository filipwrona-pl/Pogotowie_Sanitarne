import { opinia, type TrescMiast, type TrescPrac } from "../CzesciGrup";

export const opiniaNaStart = opinia("Ewa", "Chorzów");

export const prace: TrescPrac = {
  naglowek: "Czyszczenie elewacji z graffiti|na różnych budynkach",
  tlo: "zielen",
  uklad: "wiersze",
  prace: [
    { nazwa: "Usuwanie graffiti z elewacji budynków", opis: "Czyścimy tynk, cegłę, kamień i szkło. Sposób dobieramy do ściany." },
    { nazwa: "Blok i wspólnota", opis: "Sfotografuj też garaże i wiatę śmietnikową. Możesz dołączyć [inne prace w budynku](/budynki-i-wspolnoty)." },
    { nazwa: "Kamienica", opis: "Tynk, cegłę i kamień czyścimy różnymi sposobami. Przyślij zdjęcie każdego z tych miejsc." },
    { nazwa: "Sklep i lokal usługowy", opis: "Czyścimy rolety, drzwi i witryny. Przy okazji możemy [umyć pozostałe okna](/mycie-okien-nieotwieranych)." },
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Usuwanie graffiti w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  bezGory: true,
  akapit:
    "Graffiti usuwamy w [Gliwicach](/gliwice), [Katowicach](/katowice), [Wrocławiu](/wroclaw), [Zakopanem](/zakopane) i w sąsiednich miastach.",
  dalej: "Jeździmy też [po całej Polsce](/cala-polska).",
};
