import { naStart } from "@/lib/wybor";

// Okna do wyboru. Kadry są w metrach na rysunku budynku: x od lewej, y od ziemi.
export type Kadr = { x: number; y: number; w: number; h: number; napis: "nad" | "pod" | "w" };

export type RodzajOkna = {
  id: string;
  nazwa: string;
  dostep: string;
  zdjecia: [string, string];
  srodek: number;
  kadry: [Kadr, Kadr];
};

export const okna: RodzajOkna[] = [
  {
    id: "klatka",
    nazwa: "Klatka schodowa",
    dostep:
      "Ze schodów umyjesz co najwyżej wewnętrzną stronę, i to nie na całej wysokości. Od ulicy dojeżdżamy podnośnikiem, jeśli pod ścianą jest twarde miejsce na auto.",
    zdjecia: ["cała ściana z ulicy, od ziemi do dachu", "ziemia i wejście pod oknem"],
    srodek: 5,
    kadry: [
      { x: 0.5, y: -0.4, w: 6.1, h: 12.9, napis: "w" },
      { x: 1.8, y: -0.1, w: 3.4, h: 2.6, napis: "w" },
    ],
  },
  {
    id: "witryna",
    nazwa: "Witryna",
    dostep:
      "Do dolnej części zwykle sięga się z chodnika. Kłopot sprawiają góra szyby, szyld i rzeczy, które stoją przed wejściem.",
    zdjecia: ["cała witryna razem z szyldem i chodnikiem", "najbrudniejszy fragment szyby z bliska"],
    srodek: 8.6,
    kadry: [
      { x: 5.75, y: -0.4, w: 6.1, h: 4.6, napis: "nad" },
      { x: 6.2, y: 0.3, w: 1.9, h: 1.3, napis: "nad" },
    ],
  },
  {
    id: "fasada",
    nazwa: "Przeszklona fasada",
    dostep:
      "Tu nie ma żadnego skrzydła, przez które dałoby się sięgnąć na zewnątrz. Liczy się wysokość ostatniego rzędu szyb i to, co rośnie albo stoi pod ścianą.",
    zdjecia: ["cała fasada, od ziemi do ostatniego rzędu szyb", "ziemia pod fasadą: trawnik, schody, krzewy"],
    srodek: 14,
    kadry: [
      { x: 10.9, y: -0.4, w: 6.3, h: 10.6, napis: "nad" },
      { x: 11.6, y: -0.1, w: 5.1, h: 2.4, napis: "w" },
    ],
  },
  {
    id: "swietlik",
    nazwa: "Świetlik w dachu",
    dostep:
      "Nie wchodź na dach, żeby go sfotografować. Zrób zdjęcie ze środka, stojąc na podłodze. Powiedz nam też, czy budynek ma wyjście na dach.",
    zdjecia: ["cały budynek z ulicy, razem z dachem", "świetlik od środka, zrobiony z podłogi"],
    srodek: 21,
    kadry: [
      { x: 17.1, y: -0.4, w: 8.4, h: 7.6, napis: "nad" },
      { x: 20.4, y: 0.15, w: 4.2, h: 6.4, napis: "nad" },
    ],
  },
  {
    id: "wejscie",
    nazwa: "Okno nad wejściem",
    dostep:
      "Pod oknem jest daszek, na którym nie wolno stawać. Trzeba podjechać z boku albo sięgnąć ponad nim, więc ważne jest, jak daleko wystaje.",
    zdjecia: ["wejście, daszek i okno na jednym zdjęciu", "daszek z boku, żeby było widać, jak wystaje"],
    srodek: 19,
    kadry: [
      { x: 17.05, y: -0.4, w: 3.3, h: 5.2, napis: "nad" },
      { x: 17.25, y: 2.25, w: 2.9, h: 0.75, napis: "pod" },
    ],
  },
];

export const wybor = naStart(okna[0].id);
