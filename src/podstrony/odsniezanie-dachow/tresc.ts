import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Ewa", "Chorzów");

export const opinie: TrescOpinii = {
  naglowek: "Opinie z Fixly o naszej pracy",
  duza: opinia("Alicja", "Piotrków Trybunalski"),
  male: [opinia("Wojtek", "Katowice"), opinia("Józek", "Katowice")],
  tlo: "mieta",
  uklad: "karta",
};

export const wiecej: TrescUslugi = {
  naglowek: "Dachy, sople i nawisy, którymi się zajmujemy",
  tlo: "mieta",
  uklad: "kolumny",
  czesci: [
    [
      "Odśnieżanie dachu płaskiego",
      "Śnieg nie ma jak się z niego zsunąć, a po odwilży robi się cięższy. Zdejmujemy go równo z całej powierzchni, żeby nie przeciążyć jednej strony.",
    ],
    [
      "Hale, magazyny i sklepy",
      "Wskaż świetliki, klapy dymowe i instalacje, które zniknęły pod śniegiem. Zanim zaczniemy, trzeba też odgrodzić miejsce, na które śnieg będzie spadał.",
    ],
    [
      "Usuwanie sopli z dachu",
      "Sople rosną tam, gdzie ciepło ucieka przez dach i topi śnieg. Strącamy je z podnośnika albo z góry, a chodnik pod nimi jest w tym czasie zamknięty.",
    ],
    [
      "Usuwanie nawisów śnieżnych",
      "Nawis potrafi spaść bez ostrzeżenia, zwłaszcza gdy w dzień jest na plusie. Zgłoś go, gdy tylko zobaczysz, że śnieg wystaje poza krawędź dachu.",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Odśnieżanie dachów w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  uklad: "wiersze",
  teksty: [
    "Odśnieżamy hale, bloki i domy, także w Pyskowicach, Zabrzu i Knurowie.",
    "Przy sklepie ustal z nami porę, w której pod ścianą nie ma klientów. Jeździmy też do Dąbrowy Górniczej i Mysłowic.",
    "Mokry śnieg po odwilży waży najwięcej, nawet gdy warstwa jest cienka. Przyjeżdżamy też do Oleśnicy i Brzegu Dolnego.",
    "Śniegu przybywa tu tygodniami, więc zadzwoń, zanim warstwa urośnie. Dojeżdżamy do Kościeliska, Poronina i Bukowiny Tatrzańskiej.",
  ],
  dalej: "Dach do odśnieżenia jest w innym mieście? Zadzwoń, przyjmujemy zlecenia [w całej Polsce](/cala-polska).",
};
