import { opinia, type TrescMiast, type TrescPrac } from "../CzesciGrup";

export const opiniaNaStart = opinia("Ewa", "Chorzów");

export const prace: TrescPrac = {
  naglowek: "Czyszczenie rynien w domu i udrażnianie rur",
  tlo: "jasne",
  uklad: "wiersze",
  prace: [
    { nazwa: "Czyszczenie i udrażnianie rynien", opis: "Wybieramy liście, mech i piasek z całej długości rynny, w domach, blokach i halach." },
    { nazwa: "Udrażnianie rur spustowych", opis: "Zator w kolanku albo przy ziemi przepychamy sprężyną, bez kucia ściany." },
    { nazwa: "Rynny zapchane przez ptaki", opis: "Po wyczyszczeniu możemy założyć [kolce wzdłuż krawędzi](/zabezpieczenie-przed-ptactwem)." },
    { nazwa: "Praca z podnośnika", opis: "Sięgamy do wyższych rynien. Z kosza możemy też [umyć okna z zewnątrz](/mycie-okien-nieotwieranych)." },
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Czyszczenie rynien w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "zielen",
  akapit:
    "Dojeżdżamy do [Gliwic](/gliwice), [Katowic](/katowice), [Wrocławia](/wroclaw), [Zakopanego](/zakopane) i pobliskich miejscowości. W górach liście trzeba wybrać wcześniej, zanim w rynnie zrobi się lód.",
  dalej: "Wyjeżdżamy też [poza te okolice](/cala-polska).",
};
