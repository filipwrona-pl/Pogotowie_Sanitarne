import { opinia, type TrescMiast, type TrescPrac } from "../CzesciGrup";

export const opiniaNaStart = opinia("Ewa", "Chorzów");

export const prace: TrescPrac = {
  naglowek: "Mycie okien z zewnątrz|w bloku, biurze i sklepie",
  tlo: "czern",
  uklad: "obok",
  prace: [
    { nazwa: "Specjalistyczne mycie okien nieotwieranych", opis: "Myjemy szybę, ramę i parapet od zewnątrz, kijem z ziemi albo z podnośnika." },
    { nazwa: "Okna na klatce schodowej", opis: "Podaj liczbę wejść i pięter. Zobacz też [inne prace dla wspólnot](/budynki-i-wspolnoty)." },
    { nazwa: "Mycie witryn i przeszkleń", opis: "Godzinę dopasujemy do otwarcia sklepu. Napis sprayem usuwamy jak [graffiti](/usuwanie-graffiti)." },
    { nazwa: "Mycie okien z podnośnika", opis: "Kosz podjeżdża do samej szyby. Trzeba wcześniej przestawić auta spod ściany." },
    { nazwa: "Okna po remoncie elewacji", opis: "Nie zdrapuj farby ani tynku nożem. Dobierzemy sposób, który nie porysuje szkła." },
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Mycie okien z zewnątrz w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "zielen",
  akapit:
    "Przeszklenia klatek, biur, sklepów i pensjonatów myjemy w [Gliwicach](/gliwice), [Katowicach](/katowice), [Wrocławiu](/wroclaw), [Zakopanem](/zakopane) i okolicy.",
  dalej: "Bierzemy też zlecenia [z dalszych miejsc](/cala-polska).",
};
