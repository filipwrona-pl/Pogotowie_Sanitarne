import { opinia, type TrescMiast, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Ewa", "Chorzów");

export const wiecej: TrescUslugi = {
  naglowek: "Odśnieżanie dachów płaskich, hal i sklepów",
  tlo: "zielen",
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
      "Sople rosną tam, gdzie ciepło ucieka przez dach i topi śnieg, a także przy [zapchanych rynnach](/czyszczenie-rynien). Strącamy je z podnośnika albo z góry, a chodnik pod nimi jest w tym czasie zamknięty.",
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
  bezGory: true,
  akapit:
    "Zimą odśnieżamy hale, sklepy, bloki i domy w [Gliwicach](/gliwice), [Katowicach](/katowice), [Wrocławiu](/wroclaw), [Zakopanem](/zakopane) i okolicy. Przy sklepie ustal z nami porę, w której pod ścianą nie ma klientów. Na Podhalu śniegu przybywa tygodniami, więc zadzwoń, zanim warstwa urośnie.",
  dalej: "Dach do odśnieżenia jest w innym mieście? Zadzwoń, przyjmujemy zlecenia [w całej Polsce](/cala-polska).",
};
