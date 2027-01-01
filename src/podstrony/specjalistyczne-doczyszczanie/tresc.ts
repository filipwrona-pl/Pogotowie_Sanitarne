import { opinia, type TrescMiast, type TrescPrac } from "../CzesciGrup";

export const opiniaNaStart = opinia("Agnieszka", "Katowice");

export const prace: TrescPrac = {
  naglowek: "Kiedy zamówić specjalistyczne doczyszczanie",
  tlo: "czern",
  uklad: "obok",
  prace: [
    { nazwa: "Specjalistyczne doczyszczanie", opis: "Usuwamy brud, który wsiąkł, zasechł albo zbierał się latami." },
    { nazwa: "Mocno zabrudzone mieszkania, domy i piwnice", opis: "Jeśli mieszkanie jest też zagracone, zacznij od [sprzątania po zbieraczach](/sprzatanie-po-zbieraczach)." },
    { nazwa: "Przed sprzedażą albo wynajmem", opis: "Najlepiej umówić się, gdy lokal jest już pusty." },
    { nazwa: "Po wyniesieniu mebli", opis: "Po [opróżnieniu mieszkania](/oproznianie-mieszkan-i-pustostanow) czyścimy podłogi, drzwi i ściany, które zasłaniały szafy." },
    { nazwa: "Dezynfekcja i usuwanie zapachu", opis: "Czyste powierzchnie możemy [zdezynfekować](/dezynfekcja), a zapach papierosów usunąć [ozonowaniem](/ozonowanie-i-dezodoryzacja)." },
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Doczyszczanie w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  bezGory: true,
  akapit:
    "Dojeżdżamy do [Gliwic](/gliwice), [Katowic](/katowice), [Wrocławia](/wroclaw), [Zakopanego](/zakopane) i okolicznych miejscowości.",
  dalej: "O doczyszczanie możesz zapytać [z każdego miejsca w Polsce](/cala-polska).",
};
