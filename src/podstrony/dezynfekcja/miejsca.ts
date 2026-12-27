import { naStart } from "@/lib/wybor";

// Miejsca na rysunku i sytuacje, w których się zapalają. x i y w jednostkach rysunku (720 × 392 na każdą połowę).

export type Miejsce = {
  id: string;
  nazwa: string;
  czesc: "klatka" | "mieszkanie";
  x: number;
  y: number;
  podpis: "gora" | "dol" | "prawo";
  // Podpis przy krawędzi rysunku wyrównany do kółka zamiast na środku.
  brzeg?: "lewy" | "prawy";
  opis: string;
};

export const miejsca: Miejsce[] = [
  {
    id: "domofon",
    nazwa: "Domofon",
    czesc: "klatka",
    x: 38,
    y: 156,
    podpis: "gora",
    brzeg: "lewy",
    opis: "Naciska go każdy gość i każdy kurier, a przy myciu klatki prawie nikt o nim nie pamięta.",
  },
  {
    id: "swiatlo",
    nazwa: "Światło",
    czesc: "klatka",
    x: 188,
    y: 196,
    podpis: "gora",
    opis: "Włącznik na klatce jest mały, a dotykają go wszyscy mieszkańcy.",
  },
  {
    id: "porecz",
    nazwa: "Poręcz",
    czesc: "klatka",
    x: 288,
    y: 154,
    podpis: "gora",
    opis: "Dłoń sunie po niej przez całe schody, dlatego liczy się cała długość, także spód.",
  },
  {
    id: "winda",
    nazwa: "Przycisk windy",
    czesc: "klatka",
    x: 524,
    y: 178,
    podpis: "gora",
    opis: "Używa go prawie każdy, kto mieszka wyżej niż na parterze.",
  },
  {
    id: "klamka",
    nazwa: "Klamka",
    czesc: "klatka",
    x: 662,
    y: 300,
    podpis: "dol",
    brzeg: "prawy",
    opis: "Łapiesz ją po powrocie do domu, zanim umyjesz ręce. Czyścimy ją z obu stron drzwi.",
  },
  {
    id: "wlacznik",
    nazwa: "Włącznik",
    czesc: "mieszkanie",
    x: 48,
    y: 194,
    podpis: "gora",
    brzeg: "lewy",
    opis: "Dłoń szuka go po ciemku, więc ślady zostają też na ścianie dookoła.",
  },
  {
    id: "listwa",
    nazwa: "Listwa przy podłodze",
    czesc: "mieszkanie",
    x: 62,
    y: 352,
    podpis: "prawo",
    opis: "Brudna woda wchodzi pod listwę i zostaje tam, choć podłoga wygląda już na czystą.",
  },
  {
    id: "parapet",
    nazwa: "Parapet",
    czesc: "mieszkanie",
    x: 190,
    y: 222,
    podpis: "dol",
    opis: "Zbiera się na nim kurz i martwe owady. Trzeba je usunąć, zanim użyjemy środka.",
  },
  {
    id: "podloga",
    nazwa: "Podłoga",
    czesc: "mieszkanie",
    x: 426,
    y: 370,
    podpis: "gora",
    opis: "Wszystko w końcu na nią trafia, a buty roznoszą to po reszcie mieszkania.",
  },
  {
    id: "bateria",
    nazwa: "Bateria",
    czesc: "mieszkanie",
    x: 552,
    y: 194,
    podpis: "gora",
    opis: "Odkręcasz ją brudną ręką, a zakręcasz już umytą.",
  },
  {
    id: "spluczka",
    nazwa: "Spłuczka",
    czesc: "mieszkanie",
    x: 676,
    y: 224,
    podpis: "gora",
    brzeg: "prawy",
    opis: "Dotykasz jej przed umyciem rąk, tak samo jak deski i klamki w łazience.",
  },
];

export type Sytuacja = {
  id: string;
  nazwa: string;
  miejsca: string[];
  start: string;
  tekst: string;
  link?: { href: string; nazwa: string };
};

export const sytuacje: Sytuacja[] = [
  {
    id: "zgon",
    nazwa: "Po zgonie",
    miejsca: ["podloga", "klamka", "wlacznik", "parapet", "bateria"],
    start: "Zaczynamy od miejsca, w którym leżała zmarła osoba",
    tekst: "Usuwamy to, co nasiąkło, myjemy pokój i dezynfekujemy go. Na końcu zostają klamki, włączniki i łazienka.",
    link: { href: "/sprzatanie-po-zgonie", nazwa: "Sprzątanie po zgonie" },
  },
  {
    id: "scieki",
    nazwa: "Po ściekach",
    miejsca: ["listwa", "podloga", "bateria", "spluczka"],
    start: "Zaczynamy od zebrania wody i szlamu",
    tekst: "Potem wynosimy nasiąknięte rzeczy i myjemy podłogę oraz dół ścian. Dezynfekcja jest ostatnia.",
    link: { href: "/sprzatanie-po-zalaniu", nazwa: "Sprzątanie po zalaniu" },
  },
  {
    id: "choroba",
    nazwa: "Po chorobie",
    miejsca: ["klamka", "wlacznik", "bateria", "spluczka"],
    start: "Zaczynamy od zaleceń lekarza lub sanepidu",
    tekst:
      "To oni decydują, co robić przy chorobie zakaźnej domownika. Powiedz nam przez telefon, jakie masz zalecenia, a ustalimy, które pomieszczenia zdezynfekować.",
  },
  {
    id: "budynek",
    nazwa: "Budynek wspólny",
    miejsca: ["domofon", "swiatlo", "porecz", "winda", "klamka"],
    start: "Zaczynamy od rozmowy z zarządcą",
    tekst:
      "Ustalamy klatki i piętra, porę pracy i to, jak uprzedzić mieszkańców. Potem zajmujemy się miejscami, których dotyka każdy.",
  },
];

export const start = `sytuacja:${sytuacje[0].id} miejsce:${sytuacje[0].miejsca[0]}`;
export const wybor = naStart(start);
export const wSytuacjach = (id: string) =>
  sytuacje
    .filter((x) => x.miejsca.includes(id))
    .map((x) => `sytuacja:${x.id}`)
    .join(" ");
