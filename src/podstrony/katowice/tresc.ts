export const czesci: {
  nazwa: string;
  dzielnice: string[];
  sprawy: [sytuacja: string, usluga: string, slug: string][];
}[] = [
  {
    nazwa: "Śródmieście",
    dzielnice: ["Śródmieście", "Koszutka", "Bogucice", "Osiedle Paderewskiego-Muchowiec"],
    sprawy: [
      ["Ktoś zmarł w mieszkaniu w kamienicy", "Sprzątanie po zgonach", "sprzatanie-po-zgonie"],
      ["Woda zalała lokal na parterze", "Sprzątanie po zalaniach", "sprzatanie-po-zalaniu"],
      ["Gołębie obsiadły parapety i gzymsy", "Kolce i siatki", "zabezpieczenie-przed-ptactwem"],
    ],
  },
  {
    nazwa: "Północ",
    dzielnice: ["Załęże", "Dąb", "Wełnowiec-Józefowiec", "Osiedle Witosa", "Osiedle Tysiąclecia"],
    sprawy: [
      ["Pękła rura w bloku i woda zeszła piętro niżej", "Sprzątanie po zalaniach", "sprzatanie-po-zalaniu"],
      ["Po pożarze u sąsiada na klatce czuć dym", "Ozonowanie", "ozonowanie-i-dezodoryzacja"],
      ["W sypialni pojawiły się pluskwy", "Dezynsekcja", "dezynsekcja"],
    ],
  },
  {
    nazwa: "Wschód",
    dzielnice: ["Zawodzie", "Dąbrówka Mała", "Szopienice-Burowiec", "Janów-Nikiszowiec", "Giszowiec"],
    sprawy: [
      ["Paliło się w kuchni, na ścianach została sadza", "Sprzątanie po pożarach", "sprzatanie-po-pozarze"],
      ["Piwnica w familoku jest pełna starych rzeczy", "Opróżnianie piwnic i mieszkań", "oproznianie-mieszkan-i-pustostanow"],
      ["W komórce lokatorskiej biegają szczury", "Deratyzacja", "deratyzacja"],
    ],
  },
  {
    nazwa: "Południe",
    dzielnice: ["Piotrowice-Ochojec", "Zarzecze", "Kostuchna", "Podlesie", "Murcki"],
    sprawy: [
      ["Po ulewie w piwnicy domu stoi woda", "Sprzątanie po zalaniach", "sprzatanie-po-zalaniu"],
      ["Bliska osoba zmarła we własnym domu", "Sprzątanie po zgonach", "sprzatanie-po-zgonie"],
      ["Rynny zatkały się liśćmi", "Czyszczenie rynien", "czyszczenie-rynien"],
    ],
  },
  {
    nazwa: "Zachód",
    dzielnice: ["Ligota-Panewniki", "Załęska Hałda-Brynów", "Brynów-Osiedle Zgrzebnioka"],
    sprawy: [
      ["Dom po rodzicach trzeba opróżnić przed sprzedażą", "Opróżnianie domów", "oproznianie-mieszkan-i-pustostanow"],
      ["Po pożarze w całym mieszkaniu czuć dym", "Sprzątanie po pożarach", "sprzatanie-po-pozarze"],
      ["Na strychu słychać myszy", "Deratyzacja", "deratyzacja"],
    ],
  },
];
