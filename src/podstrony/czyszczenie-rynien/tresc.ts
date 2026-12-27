import { opinia, type TrescMiast, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Ewa", "Chorzów");

export const cytat = opinia("Józek", "Katowice");

export const wiecej: TrescUslugi = {
  naglowek: "Czyszczenie i udrażnianie rynien krok dalej",
  tlo: "jasne",
  uklad: "wiersze",
  czesci: [
    [
      "Rynny w domu jednorodzinnym",
      "Powiedz, ile dom ma pięter i czy pod okapem zmieści się podnośnik. Z kosza możemy też [umyć okna z zewnątrz](/mycie-okien-nieotwieranych). Po czyszczeniu popatrz przy najbliższym deszczu, czy woda leci rurą do samego dołu.",
    ],
    [
      "Udrażnianie rur spustowych",
      "Zator najczęściej siedzi w kolanku albo tuż przy ziemi. Przepychamy go sprężyną, bez kucia ściany. Jeśli rura wchodzi pod ziemię, powiedz, dokąd odprowadza wodę.",
    ],
    [
      "Rynny zapchane przez ptaki",
      "Gołębie znoszą do rynien gałązki i pióra. Po wyczyszczeniu możemy założyć [kolce wzdłuż krawędzi](/zabezpieczenie-przed-ptactwem), żeby przestały tam siadać.",
    ],
    [
      "Czym grozi pełna rynna",
      "Woda spływa po elewacji, moczy tynk i wsiąka przy fundamencie. Zimą zamarza, a ciężar lodu wygina haki i może oberwać całą rynnę. Sople nad chodnikiem zgłoś od razu, usuwamy je przy [odśnieżaniu dachów](/odsniezanie-dachow).",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Czyszczenie rynien w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "zielen",
  teksty: [
    "Czyścimy rynny na domach, blokach i halach, także w Knurowie, Mikołowie i Rybniku.",
    "Przy bloku sprawdź, gdzie pod ścianą może stanąć podnośnik. Jeździmy też do Jaworzna i Siemianowic Śląskich.",
    "Do rynien od podwórka kamienicy trudno podjechać, więc przyślij zdjęcie. Przyjeżdżamy też do Trzebnicy i Sobótki.",
    "Tu liście trzeba wybrać wcześniej, zanim w rynnie zrobi się lód. Dojeżdżamy do Kościeliska i Bukowiny Tatrzańskiej.",
  ],
  dalej: "Budynek stoi w innym mieście? Zadzwoń, wyjeżdżamy też [poza te okolice](/cala-polska).",
};
