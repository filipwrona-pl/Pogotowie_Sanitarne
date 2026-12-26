import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Kasia", "Warszawa");

export const opinie: TrescOpinii = {
  naglowek: "Opinie o sprzątaniu i czyszczeniu",
  duza: opinia("Wojtek", "Katowice"),
  male: [opinia("Józek", "Katowice"), opinia("Agnieszka", "Katowice")],
  tlo: "jasne",
  uklad: "szeroki",
  bezGory: true,
};

export const wiecej: TrescUslugi = {
  naglowek: "Dezynfekcja pomieszczeń po różnych zdarzeniach",
  tlo: "jasne",
  uklad: "obok",
  czesci: [
    [
      "Dezynfekcja po zgonie",
      "Dezynfekujemy pokój, w którym leżał zmarły, i miejsca, których dotykali domownicy oraz służby. Zwykle robimy to razem ze sprzątaniem. Jeśli mieszkanie jest już posprzątane, zapytaj o samą dezynfekcję.",
    ],
    [
      "Dezynfekcja po ściekach i zalaniu",
      "Obejmuje posadzkę, dół ścian, odpływy, progi i nóżki mebli. W piwnicy wspólnoty wskaż nam też komórki, do których woda weszła pod drzwiami.",
    ],
    [
      "Zamgławianie",
      "Zamgławiacz rozpyla środek w drobnej mgle, która siada też tam, gdzie trudno sięgnąć ręką. Pomieszczenie trzeba przedtem umyć, a w trakcie zabiegu nikogo nie może być w środku.",
    ],
    [
      "Po gołębiach, myszach i szczurach",
      "Odchody zbieramy na mokro, a balkon, strych albo piwnicę dezynfekujemy. Potem możemy założyć [siatkę lub kolce](/zabezpieczenie-przed-ptactwem) albo zrobić [deratyzację](/deratyzacja).",
    ],
    [
      "Mieszkanie po poprzednim lokatorze",
      "Przed wprowadzeniem się nowej osoby dezynfekujemy łazienkę, kuchnię, klamki i włączniki. Materac po kimś obcym lepiej po prostu wymienić.",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Dezynfekcja w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "mieta",
  uklad: "kolumny",
  teksty: [
    "Mamy tu siedzibę. Dezynfekujemy mieszkania, piwnice i lokale, również w Rudzie Śląskiej, Bytomiu i Rybniku.",
    "Mieliśmy tu roczną umowę na dezynfekcję w budynkach komunalnych. Dojeżdżamy też do Tychów, Mikołowa i Jaworzna.",
    "Zadzwonić może lokator, właściciel albo wspólnota. Przyjeżdżamy też do Brzegu Dolnego, Oławy i Siechnic.",
    "W pensjonacie ustalimy porę tak, żeby goście wrócili po wietrzeniu. Jeździmy też do Poronina i Bukowiny Tatrzańskiej.",
  ],
  dalej: "Dezynfekcji potrzebujesz w innym mieście? Zadzwoń, pracujemy [w całej Polsce](/cala-polska).",
};
