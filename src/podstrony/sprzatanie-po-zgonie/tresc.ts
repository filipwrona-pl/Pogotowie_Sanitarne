import { opinia, type TrescMiast, type TrescOpinii } from "../CzesciGrup";

export const opiniaNaStart = opinia("Kasia", "Warszawa");

export const opinie: TrescOpinii = {
  naglowek: "Opinie po sprzątaniu w Katowicach",
  tlo: "czern",
  uklad: "obok",
  duza: opinia("Wojtek", "Katowice"),
  male: [opinia("Agnieszka", "Katowice")],
};

export const zakres: [naglowek: string, tekst: string][] = [
  [
    "Sprzątanie miejsca, w którym leżał zmarły",
    "Myjemy podłogę, ściany i meble. Czego nie da się doczyścić, pakujemy jeszcze w pokoju i wynosimy, żeby nie roznieść niczego po klatce schodowej.",
  ],
  [
    "Dezynfekcja mieszkania po zgonie",
    "Krew i wydzieliny mogą przenosić choroby, nawet gdy plama dawno wyschła. Umyte powierzchnie [dezynfekujemy](/dezynfekcja) w odzieży ochronnej, a przesiąknięte panele i wykładziny wcześniej zdejmujemy.",
  ],
  [
    "Usuwanie zapachu po zmarłym",
    "Samo wietrzenie zwykle nie wystarcza. Wynosimy to, co nasiąkło, i sprawdzamy sąsiednie pokoje. Jeśli nadal coś czuć, robimy [ozonowanie](/ozonowanie-i-dezodoryzacja).",
  ],
  [
    "Opróżnianie mieszkania po zmarłym",
    "Wynajmowany albo komunalny lokal trzeba często zwrócić pusty. Możemy [opróżnić mieszkanie](/oproznianie-mieszkan-i-pustostanow), piwnicę i garaż, a [meble wywieźć](/wywoz-odpadow).",
  ],
  [
    "Sprzątanie po samobójstwie",
    "Wchodzimy, gdy policja lub prokurator zwolni mieszkanie. Nie musisz tam wracać ani niczego tłumaczyć. Jeśli potrzebujesz rozmowy, zadzwoń pod bezpłatny numer wsparcia [800 70 2222](tel:800702222).",
  ],
];

export const miasta: TrescMiast = {
  naglowek: "Sprzątanie po zgonie w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  teksty: [
    "Sprzątamy po zmarłych w blokach i w domach, w mieście i w okolicy.",
    "Dezynfekowaliśmy tu po zgonach mieszkania w budynkach komunalnych.",
    "Mieszkasz w innym mieście niż zmarły? Przez telefon ustalimy, kto nas wpuści.",
    "Sprzątamy w domach, pensjonatach i mieszkaniach na wynajem.",
  ],
  dalej: "Przyjeżdżamy też do [innych części Polski](/cala-polska).",
};
