import { opinia, type TrescMiast, type TrescPrac } from "../CzesciGrup";

export const opiniaNaStart = opinia("Józek", "Katowice");

export const prace: TrescPrac = {
  naglowek: "Siatki na balkon, kolce i sprzątanie po gołębiach",
  tlo: "czern",
  uklad: "kolumny",
  prace: [
    { nazwa: "Montaż siatek przeciw gołębiom", opis: "Na balkonach, oknach strychu i we wnękach. Z ulicy siatki prawie nie widać." },
    { nazwa: "Montaż kolców przeciw gołębiom", opis: "Na parapetach, gzymsach i szyldach. Ptak nie może tam wygodnie usiąść." },
    { nazwa: "Osiatkowanie balkonów", opis: "Siatka zamyka całe otwarcie balkonu. We wspólnocie zapytaj wcześniej o jej kolor." },
    { nazwa: "Osiatkowanie budynków", opis: "Wnęki, świetliki i podwórka kamienic. Takie [prace w budynku](/budynki-i-wspolnoty) zleca zwykle zarządca." },
    { nazwa: "Kolcowanie budynków przeciw gołębiom", opis: "Gzymsy i attyki na całej długości. Przy okazji możemy [wyczyścić rynny](/czyszczenie-rynien)." },
    { nazwa: "Czyszczenie powierzchni z odchodów gołębi", opis: "Zbieramy odchody i pióra, myjemy i robimy [dezynfekcję](/dezynfekcja)." },
    { nazwa: "Sprzątanie po gołębiach", opis: "Balkony, parapety i strychy. Możesz zamówić samo sprzątanie, bez montażu." },
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Siatki i kolce na gołębie w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "czern",
  teksty: [
    "Zabezpieczamy balkony, strychy i elewacje, także w Zabrzu, Bytomiu i Pyskowicach.",
    "Czyściliśmy tu balkon po gołębiach i zakładaliśmy siatkę. Dojeżdżamy do Sosnowca, Chorzowa i Mikołowa.",
    "Zabezpieczamy gzymsy kamienic i okna. Przyjeżdżamy też do Oławy i Kątów Wrocławskich.",
    "Przy montażu bierzemy pod uwagę śnieg zsuwający się z dachu. Jeździmy też do Nowego Targu i Poronina.",
  ],
  dalej: "Siatki i kolce montujemy [w całej Polsce](/cala-polska).",
};
