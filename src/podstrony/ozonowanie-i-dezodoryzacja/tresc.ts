import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Kasia", "Warszawa");

export const opinie: TrescOpinii = {
  naglowek: "Jak oceniają nas klienci na Fixly",
  duza: opinia("Agnieszka", "Katowice"),
  male: [opinia("Wojtek", "Katowice"), opinia("Jola", "Bytom")],
  tlo: "czern",
  uklad: "karta",
};

export const wiecej: TrescUslugi = {
  naglowek: "Ozonowanie i dezodoryzacja pomieszczeń",
  tlo: "mieta",
  uklad: "obok",
  czesci: [
    [
      "Mieszkanie po poprzednich właścicielach",
      "Po zakupie zostaje często zapach papierosów, zwierząt albo kuchni. Ozonuj puste mieszkanie, po umyciu ścian i podłóg, a przed wniesieniem własnych mebli.",
    ],
    [
      "Ozonowanie po zgonie i po pożarze",
      "Tu ozon jest ostatnim etapem. Wcześniej trzeba wynieść to, co nasiąkło, zebrać sadzę i umyć pomieszczenia. Te prace możesz zlecić nam razem z ozonowaniem.",
    ],
    [
      "Piwnice, garaże i budynki",
      "W dużym pomieszczeniu liczy się kubatura i to, czy da się je szczelnie zamknąć. Podaj metraż, wysokość i liczbę wejść. W budynku wspólnym trzeba uprzedzić mieszkańców i na czas zabiegu zamknąć dostęp.",
    ],
    [
      "Dezodoryzacja",
      "Tak nazywa się całe usuwanie zapachu: szukanie źródła, mycie, wyniesienie nasiąkniętych rzeczy i na końcu ozon. Czasem wystarczy sam początek i ozonować już nie trzeba.",
    ],
    [
      "Ozonowanie a dezynfekcja",
      "Ozon nie usunie plam ani brudu. Po ściekach albo po zgonie potrzebna jest osobna [dezynfekcja](/dezynfekcja) umytych powierzchni.",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Ozonowanie w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  uklad: "kolumny",
  teksty: [
    "Ozonujemy mieszkania, domy i piwnice, także w Zabrzu, Mikołowie i Rybniku.",
    "W bloku uprzedź domowników, że na czas zabiegu nikt nie może wejść do mieszkania. Jeździmy też do Sosnowca i Jaworzna.",
    "Mieszkanie idzie pod wynajem? Umów ozonowanie, zanim wprowadzi się lokator. Przyjeżdżamy też do Oławy i Trzebnicy.",
    "W pokoju po palących gościach trzeba najpierw umyć ściany i wyprać tkaniny. Dojeżdżamy do Bukowiny Tatrzańskiej i Nowego Targu.",
  ],
  dalej: "Zapach dokucza Ci w innym mieście? Zadzwoń, jeździmy też [w dalsze miejsca](/cala-polska).",
};
