import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Kasia", "Warszawa");

export const opinie: TrescOpinii = {
  naglowek: "Co piszą o nas klienci",
  tlo: "czern",
  uklad: "obok",
  duza: opinia("Wojtek", "Katowice"),
  male: [opinia("Agnieszka", "Katowice"), opinia("Jola", "Bytom")],
};

export const wiecej: TrescUslugi = {
  naglowek: "Kiedy dzwoni się po firmę sprzątającą po zgonie",
  tlo: "jasne",
  uklad: "obok",
  czesci: [
    [
      "Sprzątanie po samobójstwie",
      "Wchodzimy, gdy policja lub prokurator zwolni mieszkanie. Krew i inne ślady usuwamy z podłogi, ścian i mebli, a potem dezynfekujemy całe miejsce. Rodzina nie musi tam wracać. Wystarczy adres, piętro i telefon do osoby, która otworzy drzwi.",
    ],
    [
      "Gdy zmarłego znaleziono po wielu dniach",
      "Płyny wsiąkają wtedy w materac, panele, a czasem w samą wylewkę. Zniszczone warstwy trzeba zdjąć, żeby zdezynfekować podłogę pod nimi. W bloku zapach potrafi wejść do wentylacji, więc powiedz nam, czy czują go sąsiedzi.",
    ],
    [
      "Dezynfekcja mieszkania po zgonie",
      "Krew i wydzieliny mogą przenosić choroby, nawet gdy plama dawno wyschła. Dlatego [dezynfekcję](/dezynfekcja) robimy w odzieży ochronnej, a zabrudzone rzeczy pakujemy jeszcze w pokoju, żeby nie roznieść niczego po klatce schodowej.",
    ],
    [
      "Usuwanie zapachu po zmarłym",
      "Samo wietrzenie zwykle nie wystarcza. Wynosimy to, co nasiąkło, myjemy ściany i meble, które zostają, i sprawdzamy sąsiednie pokoje. Jeśli nadal coś czuć, robimy [ozonowanie](/ozonowanie-i-dezodoryzacja).",
    ],
    [
      "Mieszkanie po zmarłym do oddania",
      "Wynajmowany albo komunalny lokal trzeba często zwrócić pusty. Po sprzątaniu możemy [opróżnić mieszkanie](/oproznianie-mieszkan-i-pustostanow) i wywieźć meble, więc nie szukasz do tego drugiej firmy.",
    ],
    [
      "Od czego zależy cena sprzątania po zgonie",
      "Od czasu, jaki minął od śmierci, liczby pomieszczeń, ilości rzeczy do wywiezienia i dojazdu. Najmniej pracy jest wtedy, gdy ciało odebrano po kilku godzinach i do umycia jest jeden pokój. Więcej, gdy płyny weszły pod podłogę albo zapach czuć w całym mieszkaniu.",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Sprzątanie po zgonie w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  teksty: [
    "Sprzątamy po zmarłych w blokach i w domach, także w Zabrzu, Bytomiu, Knurowie i Rybniku.",
    "Dezynfekowaliśmy tu po zgonach mieszkania w budynkach komunalnych. Dojeżdżamy też do Chorzowa, Sosnowca i Tychów.",
    "Mieszkasz w innym mieście niż zmarły? Przez telefon ustalimy, kto nas wpuści. Jeździmy również do Oławy i Oleśnicy.",
    "Sprzątamy w domach, pensjonatach i mieszkaniach na wynajem, również w Kościelisku, Poroninie i Nowym Targu.",
  ],
  dalej: "Do śmierci doszło gdzie indziej? Zadzwoń, przyjeżdżamy także do [innych części Polski](/cala-polska).",
};
