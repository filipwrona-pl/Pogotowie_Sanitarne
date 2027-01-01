import { opinia, type TrescMiast, type TrescPrac, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Kasia", "Warszawa");

export const prace: TrescPrac = {
  naglowek: "Jakie pomieszczenia dezynfekujemy",
  tlo: "czern",
  uklad: "kolumny",
  prace: [
    { nazwa: "Dezynfekcja mieszkań", opis: "Jeden pokój albo całe mieszkanie, także po chorobie domownika i po poprzednim lokatorze." },
    { nazwa: "Dezynfekcja budynków", opis: "Klatki schodowe, windy, piwnice i inne części wspólne.", slug: "budynki-i-wspolnoty" },
    { nazwa: "Dezynfekcja pomieszczeń po zgonach", opis: "Zwykle robimy ją razem ze sprzątaniem.", slug: "sprzatanie-po-zgonie" },
    { nazwa: "Dezynfekcja pomieszczeń po zalaniach", opis: "Po ściekach i brudnej wodzie, od posadzki po dół ścian.", slug: "sprzatanie-po-zalaniu" },
  ],
};

export const wiecej: TrescUslugi = {
  naglowek: "Kiedy potrzebna jest dezynfekcja mieszkania",
  tlo: "jasne",
  uklad: "obok",
  czesci: [
    [
      "Dezynfekcja po zgonie",
      "Dezynfekujemy pokój, w którym leżał zmarły, i miejsca, których dotykali domownicy oraz służby. Jeśli mieszkanie jest już posprzątane, zapytaj o samą dezynfekcję.",
    ],
    [
      "Dezynfekcja po ściekach i zalaniu",
      "Obejmuje posadzkę, dół ścian, odpływy i nóżki mebli. Wskaż nam też komórki, do których woda weszła pod drzwiami.",
    ],
    [
      "Zamgławianie pomieszczeń",
      "Zamgławiacz rozpyla środek w drobnej mgle, która dociera do trudnych miejsc. Pokój trzeba przedtem umyć, a w trakcie nikogo nie może być w środku.",
    ],
    [
      "Dezynfekcja po gołębiach, myszach i szczurach",
      "Zbieramy odchody i dezynfekujemy balkon, strych albo piwnicę. Możemy też założyć [siatkę lub kolce](/zabezpieczenie-przed-ptactwem) albo zrobić [deratyzację](/deratyzacja).",
    ],
    [
      "Mieszkanie po poprzednim lokatorze",
      "Dezynfekujemy łazienkę, kuchnię, klamki i włączniki, także w mieszkaniach [po zbieraczach](/sprzatanie-po-zbieraczach). Stary brud usuwa wcześniej [doczyszczanie](/specjalistyczne-doczyszczanie).",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Dezynfekcja w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  teksty: [
    "Mamy tu siedzibę. Przyjeżdżamy też do Rudy Śląskiej, Bytomia i Rybnika.",
    "Dezynfekujemy mieszkania, klatki i piwnice, także w Tychach, Mikołowie i Jaworznie.",
    "Przyjeżdżamy też do Brzegu Dolnego, Oławy i Siechnic.",
    "Dezynfekujemy też w pensjonatach. Jeździmy do Poronina i Bukowiny Tatrzańskiej.",
  ],
  dalej: "Pracujemy też [w całej Polsce](/cala-polska).",
};
