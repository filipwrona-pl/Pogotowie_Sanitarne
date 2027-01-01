import { opinia, type TrescMiast, type TrescPrac } from "../CzesciGrup";

export const opiniaNaStart = opinia("Ewa", "Chorzów");

export const prace: TrescPrac = {
  naglowek: "Odśnieżanie dachów płaskich, hal i sklepów",
  tlo: "czern",
  uklad: "kolumny",
  prace: [
    { nazwa: "Odśnieżanie dachów", opis: "Z dachu płaskiego zdejmujemy śnieg równo z całej powierzchni, żeby nie przeciążyć jednej strony." },
    { nazwa: "Odśnieżanie obiektów przemysłowych i usługowych", opis: "Hale, magazyny i sklepy. Wskaż nam świetliki, klapy i instalacje ukryte pod śniegiem." },
    { nazwa: "Usuwanie sopli lodowych", opis: "Strącamy je z podnośnika albo z góry. Często rosną przy [zapchanych rynnach](/czyszczenie-rynien)." },
    { nazwa: "Usuwanie nawisów śnieżnych", opis: "Zgłoś nawis, gdy tylko śnieg wystaje poza krawędź dachu, bo może spaść bez ostrzeżenia." },
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Odśnieżanie dachów w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  bezGory: true,
  akapit:
    "Odśnieżamy hale, sklepy, bloki i domy w [Gliwicach](/gliwice), [Katowicach](/katowice), [Wrocławiu](/wroclaw), [Zakopanem](/zakopane) i okolicy.",
  dalej: "Zlecenia przyjmujemy też [w całej Polsce](/cala-polska).",
};
