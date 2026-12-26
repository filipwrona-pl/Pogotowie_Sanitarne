export type Czesc = "srodmiescie" | "polnoc" | "wschod" | "poludnie" | "zachod";

export const czesci: {
  id: Czesc;
  nazwa: string;
  dzielnice: string[];
  sprawy: [sytuacja: string, usluga: string, slug: string][];
}[] = [
  {
    id: "srodmiescie",
    nazwa: "Śródmieście",
    dzielnice: ["Śródmieście", "Koszutka", "Bogucice", "Osiedle Paderewskiego-Muchowiec"],
    sprawy: [
      ["Ktoś zmarł w mieszkaniu w kamienicy", "Sprzątanie po zgonie", "sprzatanie-po-zgonie"],
      ["Woda zalała lokal na parterze", "Sprzątanie po zalaniu", "sprzatanie-po-zalaniu"],
      ["Gołębie obsiadły parapety i gzymsy", "Kolce i siatki", "zabezpieczenie-przed-ptactwem"],
    ],
  },
  {
    id: "polnoc",
    nazwa: "Północ",
    dzielnice: ["Załęże", "Dąb", "Wełnowiec-Józefowiec", "Osiedle Witosa", "Osiedle Tysiąclecia"],
    sprawy: [
      ["Pękła rura w bloku i woda zeszła piętro niżej", "Sprzątanie po zalaniu", "sprzatanie-po-zalaniu"],
      ["Szkoda jest zgłoszona i można już sprzątać", "Sprzątanie z ubezpieczenia", "sprzatanie-z-ubezpieczenia"],
      ["W sypialni pojawiły się pluskwy", "Dezynsekcja", "dezynsekcja"],
    ],
  },
  {
    id: "wschod",
    nazwa: "Wschód",
    dzielnice: ["Zawodzie", "Dąbrówka Mała", "Szopienice-Burowiec", "Janów-Nikiszowiec", "Giszowiec"],
    sprawy: [
      ["Paliło się w kuchni, na ścianach została sadza", "Sprzątanie po pożarze", "sprzatanie-po-pozarze"],
      ["Piwnica w familoku jest pełna starych rzeczy", "Opróżnianie piwnic i mieszkań", "oproznianie-mieszkan-i-pustostanow"],
      ["W komórce lokatorskiej biegają szczury", "Deratyzacja", "deratyzacja"],
    ],
  },
  {
    id: "poludnie",
    nazwa: "Południe",
    dzielnice: ["Piotrowice-Ochojec", "Zarzecze", "Kostuchna", "Podlesie", "Murcki"],
    sprawy: [
      ["Po ulewie w piwnicy domu stoi woda", "Sprzątanie po zalaniu", "sprzatanie-po-zalaniu"],
      ["Bliska osoba zmarła we własnym domu", "Sprzątanie po zgonie", "sprzatanie-po-zgonie"],
      ["Rynny zatkały się liśćmi", "Czyszczenie rynien", "czyszczenie-rynien"],
    ],
  },
  {
    id: "zachod",
    nazwa: "Zachód",
    dzielnice: ["Ligota-Panewniki", "Załęska Hałda-Brynów", "Brynów-Osiedle Zgrzebnioka"],
    sprawy: [
      ["Dom po rodzicach trzeba opróżnić przed sprzedażą", "Opróżnianie domów", "oproznianie-mieszkan-i-pustostanow"],
      ["Po pożarze w całym mieszkaniu czuć dym", "Sprzątanie po pożarze", "sprzatanie-po-pozarze"],
      ["Na strychu słychać myszy", "Deratyzacja", "deratyzacja"],
    ],
  },
];
