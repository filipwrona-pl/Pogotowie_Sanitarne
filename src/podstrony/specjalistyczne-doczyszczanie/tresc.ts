import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Kasia", "Warszawa");

export const opinie: TrescOpinii = {
  naglowek: "Opinie o sprzątaniu z Fixly",
  duza: opinia("Agnieszka", "Katowice"),
  male: [opinia("Wojtek", "Katowice"), opinia("Józek", "Katowice")],
  tlo: "czern",
  uklad: "karta",
};

export const wiecej: TrescUslugi = {
  naglowek: "Kiedy zamówić specjalistyczne doczyszczanie",
  tlo: "mieta",
  uklad: "kolumny",
  czesci: [
    [
      "Przed sprzedażą albo wynajmem",
      "Kupujący zaglądają do łazienki i kuchni. Czyste fugi, kabina i okap robią lepsze wrażenie niż świeża farba na brudnej ścianie. Najlepiej umówić się, gdy mieszkanie jest już puste.",
    ],
    [
      "Doczyszczanie łazienki",
      "Do każdej powierzchni dobieramy inny środek, bo ten, który usuwa kamień ze szkła, może uszkodzić fugę albo marmur. Sczerniały silikon najczęściej trzeba wymienić.",
    ],
    [
      "Kuchnia z wieloletnim tłuszczem",
      "Najwięcej zbiera się go nad kuchenką, na górze szafek i w kratce okapu. Opróżnij szafki, zanim przyjedziemy, i powiedz, czy fronty są lakierowane, foliowane czy drewniane.",
    ],
    [
      "Doczyszczanie podłogi po latach",
      "Pod meblami i dywanami zostają inne ślady niż na środku pokoju. Dlatego przed myciem odsuwamy to, co się da, i czyścimy całą powierzchnię, a nie samą plamę.",
    ],
    [
      "Po wyniesieniu mebli",
      "Po [opróżnieniu mieszkania](/oproznianie-mieszkan-i-pustostanow) widać brud, który latami zasłaniały szafy. Zajmujemy się wtedy listwami, drzwiami, włącznikami i ścianami.",
    ],
    [
      "Gdy zostaje zapach",
      "Dym z papierosów i tłuszcz z kuchni czuć jeszcze po umyciu. Gdy powierzchnie są już czyste, pomaga [ozonowanie](/ozonowanie-i-dezodoryzacja).",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Doczyszczanie w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  uklad: "kolumny",
  teksty: [
    "Doczyszczamy mieszkania, domy i lokale, także w Mikołowie, Knurowie i Tarnowskich Górach.",
    "Trzy z cytowanych tu opinii napisali klienci z Katowic. Jeździmy też do Chorzowa i Siemianowic Śląskich.",
    "Stare deski i płytki w kamienicach czyści się ostrożniej niż nowe. Dojeżdżamy do Długołęki i Kątów Wrocławskich.",
    "Pensjonat najlepiej doczyścić między sezonami, gdy pokoje są wolne. Przyjeżdżamy też do Białki Tatrzańskiej i Nowego Targu.",
  ],
  dalej: "O doczyszczanie możesz zapytać [z każdego miejsca w Polsce](/cala-polska).",
};
