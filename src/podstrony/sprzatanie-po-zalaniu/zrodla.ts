// Cztery źródła wody w przekroju: opis obok rysunku i droga wody na rysunku (współrzędne z viewBox w Przekroj.tsx).
export type Zrodlo = {
  id: string;
  nazwa: string;
  droga: string;
  zamknij: string;
  zawiadom: string;
  my: string;
  punkt: [x: number, y: number];
  // Podpisy od 2. piętra do piwnicy; wyróżniony jest indeks „twoje”.
  pietra: [string, string, string, string];
  twoje: number;
  linie: string[];
  kaluze: { x: number; y: number; szer: number; wys?: number; od: number }[];
  krople: [x: number, y: number][];
};

export const zrodla: Zrodlo[] = [
  {
    id: "dach",
    nazwa: "Dach",
    droga: "Woda płynie po stropie i wychodzi czasem kilka metrów od dziury.",
    zamknij: "Nie ma tu zaworu. Podstaw wiadro i wyłącz bezpieczniki od mokrego pokoju. Na dach nie wchodź.",
    zawiadom: "W bloku zarządcę, bo dach jest wspólny. W domu dekarza.",
    my: "Zbieramy wodę, myjemy podłogi i wynosimy to, co zamokło.",
    punkt: [330, 86],
    pietra: ["Twoje mieszkanie", "Sąsiad z dołu", "Parter", "Piwnica"],
    twoje: 0,
    linie: ["M330 90V155H652V290", "M606 296V430"],
    kaluze: [
      { x: 520, y: 292, szer: 166, od: 0.5 },
      { x: 536, y: 432, szer: 140, od: 0.7 },
    ],
    krople: [
      [652, 250],
      [606, 392],
    ],
  },
  {
    id: "rura",
    nazwa: "Rura lub pralka",
    droga: "Woda rozlewa się po całej podłodze, a potem schodzi przez strop i wzdłuż rur.",
    zamknij: "Zawór przy pralce albo pod umywalką. Jeśli nadal cieknie, główny zawór przy wodomierzu.",
    zawiadom: "Sąsiada z dołu. Gdy pękł pion, także zarządcę.",
    my: "Zbieramy wodę z podłogi i spod mebli, sprzątamy i dezynfekujemy. Rurę naprawia hydraulik.",
    punkt: [212, 408],
    pietra: ["Sąsiad z góry", "Twoje mieszkanie", "Sąsiad z dołu", "Piwnica"],
    twoje: 1,
    linie: ["M264 440V570", "M652 440V570", "M322 440V702"],
    kaluze: [
      { x: 160, y: 432, szer: 526, od: 0.12 },
      { x: 180, y: 572, szer: 180, od: 0.5 },
      { x: 556, y: 572, szer: 130, od: 0.5 },
      { x: 268, y: 702, szer: 130, od: 0.4 },
    ],
    krople: [
      [264, 516],
      [652, 516],
      [322, 656],
    ],
  },
  {
    id: "sasiad",
    nazwa: "Sąsiad z góry",
    droga: "Woda idzie po stropie do najniższego miejsca. Często wychodzi przy lampie.",
    zamknij: "Bezpieczniki od światła i kontaktów w zalanym pokoju. Zawór jest u sąsiada.",
    zawiadom: "Sąsiada. Gdy nie otwiera, zarządcę, który może zamknąć wodę w pionie.",
    my: "Sprzątamy u Ciebie, a jeśli sąsiad chce, to u niego też.",
    punkt: [232, 262],
    pietra: ["Sąsiad z góry", "Twoje mieszkanie", "Parter", "Piwnica"],
    twoje: 1,
    linie: ["M250 300V430", "M420 305H606V430"],
    kaluze: [
      { x: 160, y: 292, szer: 320, od: 0.2 },
      { x: 190, y: 432, szer: 120, od: 0.5 },
      { x: 520, y: 432, szer: 166, od: 0.5 },
    ],
    krople: [
      [250, 384],
      [606, 392],
    ],
  },
  {
    id: "kanalizacja",
    nazwa: "Kanalizacja",
    droga: "Po ulewie albo przez zator ścieki cofają się rurą i wychodzą najniższą kratką.",
    zamknij: "Niczego nie spuszczaj i nie włączaj pralki. Prąd w piwnicy wyłącz tylko wtedy, gdy skrzynka jest w suchym miejscu.",
    zawiadom: "W bloku zarządcę, w domu pogotowie wodociągowe pod numerem 994.",
    my: "Zbieramy ścieki, szorujemy i dezynfekujemy posadzkę oraz ściany. Nasiąknięte rzeczy wywozimy.",
    punkt: [895, 650],
    pietra: ["2. piętro", "1. piętro", "Parter", "Twoja piwnica"],
    twoje: 3,
    linie: ["M940 741H372V712"],
    kaluze: [
      { x: 866, y: 684, szer: 58, wys: 60, od: 0.5 },
      { x: 160, y: 672, szer: 526, wys: 38, od: 0.4 },
      { x: 694, y: 672, szer: 116, wys: 38, od: 0.4 },
    ],
    krople: [],
  },
];
