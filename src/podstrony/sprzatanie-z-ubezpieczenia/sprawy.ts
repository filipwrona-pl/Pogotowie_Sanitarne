// Czynności na trzech torach. Tor: 0 Ty, 1 ubezpieczyciel, 2 my. `od` to kolumna czasu (1–6), `ile` liczba kolumn.
export const TORY = ["Ty", "Ubezpieczyciel", "My"] as const;

export type Krok = {
  tor: 0 | 1 | 2;
  od: number;
  ile?: number;
  tekst: string;
  czeka?: string; // dopisek w układzie pionowym
};
export type Postoj = { tor: 0 | 2; od: number; ile: number; tekst: string };
export type Sprawa = {
  id: string;
  nazwa: string;
  start: number; // kolumna, od której można sprzątać
  kroki: Krok[]; // w kolejności czytania
  postoje: Postoj[];
  polisa: { pytanie: string; tekst: string };
  link: { href: string; nazwa: string };
};

const ODBIOR = "Odbierasz posprzątane mieszkanie.";

export const sprawy: Sprawa[] = [
  {
    id: "zalanie",
    nazwa: "Zalanie",
    start: 5,
    kroki: [
      { tor: 0, od: 1, tekst: "Zakręcasz wodę, robisz zdjęcia i zbierasz tyle wody, ile się da." },
      { tor: 0, od: 2, tekst: "Zgłaszasz szkodę i pytasz, czy wolno już sprzątać." },
      { tor: 1, od: 3, tekst: "Podaje numer szkody i mówi, czy będą oględziny." },
      { tor: 2, od: 3, ile: 2, tekst: "Ustalamy z Tobą zakres przez telefon. Możesz zadzwonić jeszcze przed oględzinami." },
      { tor: 1, od: 4, tekst: "Ogląda mieszkanie albo zgadza się na sprzątanie bez oględzin.", czeka: "Ty i my czekamy na tę zgodę." },
      { tor: 2, od: 5, tekst: "Usuwamy wodę, sprzątamy i dezynfekujemy." },
      { tor: 1, od: 5, ile: 2, tekst: "Rozpatruje zgłoszenie i decyduje o wypłacie." },
      { tor: 0, od: 6, tekst: ODBIOR },
    ],
    postoje: [
      { tor: 0, od: 3, ile: 2, tekst: "Czekasz na zgodę" },
      { tor: 0, od: 5, ile: 1, tekst: "Czekasz na nas" },
    ],
    polisa: {
      pytanie: "Czy polisa pokryje sprzątanie po zalaniu?",
      tekst: "Często tak, ale do ustalonego limitu. Znajdziesz go w ogólnych warunkach ubezpieczenia (OWU).",
    },
    link: { href: "/sprzatanie-po-zalaniu", nazwa: "Jak sprzątamy po zalaniu" },
  },
  {
    id: "pozar",
    nazwa: "Pożar",
    start: 5,
    kroki: [
      { tor: 0, od: 1, tekst: "Czekasz, aż straż pożarna pozwoli wejść do środka." },
      { tor: 0, od: 2, tekst: "Robisz zdjęcia i zgłaszasz szkodę. Sadzy nie wycierasz." },
      { tor: 1, od: 3, tekst: "Podaje numer szkody i umawia oględziny." },
      { tor: 2, od: 3, ile: 2, tekst: "Pytamy przez telefon, ile jest pokoi i jak daleko doszedł dym. Potem ustalamy zakres." },
      { tor: 1, od: 4, tekst: "Ogląda mieszkanie i mówi, co można wyrzucić.", czeka: "Ty i my czekamy na te oględziny." },
      { tor: 2, od: 5, tekst: "Zbieramy sadzę i usuwamy zapach spalenizny." },
      { tor: 1, od: 5, ile: 2, tekst: "Wycenia straty i decyduje o wypłacie." },
      { tor: 0, od: 6, tekst: ODBIOR },
    ],
    postoje: [
      { tor: 0, od: 3, ile: 2, tekst: "Czekasz na oględziny" },
      { tor: 0, od: 5, ile: 1, tekst: "Czekasz na nas" },
    ],
    polisa: {
      pytanie: "Czy polisa pokryje sprzątanie po pożarze?",
      tekst: "Pożar jest w większości polis mieszkaniowych. Sprawdź, ile z tej kwoty wolno przeznaczyć na sprzątanie.",
    },
    link: { href: "/sprzatanie-po-pozarze", nazwa: "Jak sprzątamy po pożarze" },
  },
  {
    id: "zgon",
    nazwa: "Zgon",
    start: 4,
    kroki: [
      { tor: 0, od: 1, tekst: "Wzywasz lekarza albo dzwonisz pod 112. Czekasz, aż służby skończą." },
      { tor: 0, od: 2, tekst: "Pytasz ubezpieczyciela wprost o sprzątanie po zgonie." },
      { tor: 1, od: 3, tekst: "Sprawdza umowę i mówi, czy obejmuje sprzątanie.", czeka: "Ty i my czekamy na tę odpowiedź." },
      { tor: 2, od: 3, tekst: "Ustalamy z Tobą zakres przez telefon." },
      { tor: 2, od: 4, ile: 2, tekst: "Sprzątamy, dezynfekujemy i usuwamy zapach. Nie musisz być wtedy w mieszkaniu." },
      { tor: 1, od: 4, ile: 2, tekst: "Jeśli umowa obejmuje sprzątanie, rozpatruje zgłoszenie i decyduje o wypłacie." },
      { tor: 0, od: 6, tekst: ODBIOR },
    ],
    postoje: [
      { tor: 0, od: 3, ile: 1, tekst: "Czekasz na odpowiedź" },
      { tor: 0, od: 4, ile: 2, tekst: "Czekasz na nas" },
    ],
    polisa: {
      pytanie: "Czy polisa pokryje sprzątanie po zgonie?",
      tekst: "Wiele umów o nim nie wspomina. Szukaj w ogólnych warunkach (OWU) słów „dezynfekcja” i „sprzątanie”, także w części o pomocy domowej (assistance). Jeśli Twoja umowa go nie obejmuje, nie ma na co czekać i można sprzątać.",
    },
    link: { href: "/sprzatanie-po-zgonie", nazwa: "Jak sprzątamy po zgonie" },
  },
];
