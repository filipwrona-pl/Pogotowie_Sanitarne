import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Aneta", "Katowice");

export const opinie: TrescOpinii = {
  naglowek: "Opinie po deratyzacji i dezynsekcji",
  tlo: "jasne",
  uklad: "obok",
  duza: opinia("Alicja", "Piotrków Trybunalski"),
  male: [opinia("Jola", "Bytom"), opinia("Agnieszka", "Jastrzębie-Zdrój")],
};

export const wiecej: TrescUslugi = {
  naglowek: "Zwalczanie myszy i szczurów w domu, bloku i firmie",
  tlo: "zielen",
  uklad: "wiersze",
  czesci: [
    [
      "Myszy w domu",
      "Najczęściej wchodzą jesienią, gdy robi się zimno, a na polach kończy się jedzenie. Rozstawiamy karmniki tam, gdzie chodzą, i mówimy, które szpary warto zamknąć.",
    ],
    [
      "Szczury w piwnicy bloku",
      "Przyciągają je śmietnik, zsyp i resztki jedzenia w komórkach. Deratyzację całej piwnicy zleca wspólnota lub administracja, a lokatorzy powinni wcześniej zabrać z komórek jedzenie i karmę.",
    ],
    [
      "Gryzonie wokół budynku",
      "Szczury kopią nory przy śmietnikach, kompostownikach i skarpach. Zajmujemy się też takim terenem. Trutka leży wtedy w zamkniętych karmnikach, a nie luzem na ziemi.",
    ],
    [
      "Magazyn, hala i sklep",
      "Sprawdzamy stacje deratyzacyjne przy wejściach, w środku i na zewnątrz. Powiedz, czy trzymacie żywność i o której najlepiej przyjechać, żeby nie przerywać pracy.",
    ],
    [
      "Sprzątanie po gryzoniach",
      "Odchody i gniazda trzeba zebrać, a miejsce [zdezynfekować](/dezynfekcja). Możemy zrobić to na strychu, w garażu i w piwnicy, a pogryzione rzeczy [wywieźć](/wywoz-odpadow). W tej samej rozmowie zgłosisz też [zalaną piwnicę](/sprzatanie-po-zalaniu), mieszkanie [po zgonie](/sprzatanie-po-zgonie) i [po pożarze](/sprzatanie-po-pozarze), także ze szkodą [z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Deratyzacja w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  teksty: [
    "Deratyzację robimy w domach, piwnicach i firmach, także w Tarnowskich Górach, Pyskowicach i Rudzie Śląskiej.",
    "Stąd jest opinia Anety z pierwszego ekranu. Przyjeżdżamy też do Mysłowic, Tychów i Siemianowic Śląskich.",
    "W starych kamienicach szczury wchodzą często z piwnic i podwórek. Jeździmy też do Kątów Wrocławskich i Sobótki.",
    "Dom, który stał pusty, sprawdź po powrocie od strychu po piwnicę. Dojeżdżamy do Rabki-Zdroju i Czarnego Dunajca.",
  ],
  dalej: "Masz kilka punktów w różnych miastach? Klientka z Piotrkowa Trybunalskiego zleciła nam już drugi. Pracujemy [w całej Polsce](/cala-polska).",
};
