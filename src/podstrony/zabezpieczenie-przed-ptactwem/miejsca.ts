export type Miejsce = {
  id: "strych" | "rynna" | "gzyms" | "parapet" | "balkon";
  nazwa: string;
  pasuje: string;
  najpierw: string;
  zapytaj: string;
  // położenie przycisku na rysunku, w procentach
  x: number;
  y: number;
};

// Kolejność z góry na dół, tak jak na rysunku.
export const miejsca: Miejsce[] = [
  {
    id: "strych",
    nazwa: "Okno strychu",
    pasuje: "Siatka na całe okno. Strych dalej się wietrzy, a ptaki nie wlecą.",
    najpierw: "Sprawdzamy, czy w środku nie zostały ptaki. Potem zbieramy odchody z podłogi i belek.",
    zapytaj: "Kto ma klucz na strych i czy można nim przejść z workami.",
    x: 78,
    y: 15.5,
  },
  {
    id: "rynna",
    nazwa: "Rynna",
    pasuje: "Kolce wzdłuż krawędzi, na której siadają gołębie.",
    najpierw: "Wybieramy z rynny pióra, odchody i resztki gniazd, bo zatykają odpływ.",
    zapytaj: "Kiedy ostatnio były czyszczone rynny. [Czyszczenie rynien](/czyszczenie-rynien) zrobimy przy okazji.",
    x: 50,
    y: 33.2,
  },
  {
    id: "parapet",
    nazwa: "Parapet",
    pasuje: "Kolce na całej długości. Okno nadal normalnie się otwiera.",
    najpierw: "Zmywamy odchody z parapetu i ze ściany pod nim. Listwa trzyma się tylko czystej powierzchni.",
    zapytaj: "Czy parapet od strony ulicy możesz zabezpieczyć na własną rękę.",
    x: 50,
    y: 50.5,
  },
  {
    id: "gzyms",
    nazwa: "Gzyms",
    pasuje: "Kolce, a na szerokim gzymsie kilka rzędów jeden za drugim.",
    najpierw: "Czyścimy górę gzymsu i zacieki na elewacji. Zwykle pracujemy z podnośnika.",
    zapytaj: "Czy budynek jest zabytkiem i gdzie przy ścianie może stanąć podnośnik.",
    x: 71,
    y: 62.2,
  },
  {
    id: "balkon",
    nazwa: "Balkon",
    pasuje: "Siatka od balustrady po sufit, napięta także po bokach.",
    najpierw: "Zabierz rzeczy z balkonu. My zbieramy odchody, myjemy płytki i dezynfekujemy.",
    zapytaj: "Czy planowany jest remont elewacji, bo wtedy siatkę trzeba zdjąć.",
    x: 32,
    y: 95.5,
  },
];
