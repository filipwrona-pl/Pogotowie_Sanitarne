// Słowa rozcięte tak, żeby wyróżnić trzy litery, po których najłatwiej je zapamiętać.
export const slowa = [
  {
    slug: "dezynfekcja",
    czesci: ["Dezyn", "fek", "cja"],
    skojarzenie: "fek jak w infekcji",
    naCo: "Bakterie i wirusy",
  },
  {
    slug: "dezynsekcja",
    czesci: ["Dezyn", "sek", "cja"],
    skojarzenie: "sek jak w insekcie",
    naCo: "Pluskwy, prusaki i inne owady",
  },
  {
    slug: "deratyzacja",
    czesci: ["De", "rat", "yzacja"],
    skojarzenie: "rat to po angielsku szczur",
    naCo: "Myszy i szczury",
  },
] as const;

export type Slowo = (typeof slowa)[number]["slug"];

export const sprawy: { nazwa: string; slowa: Slowo[]; odpowiedz: string }[] = [
  {
    nazwa: "Ktoś zmarł w mieszkaniu",
    slowa: ["dezynfekcja"],
    odpowiedz:
      "Potrzebna będzie [dezynfekcja](/dezynfekcja). Robimy ją razem ze [sprzątaniem po zgonie](/sprzatanie-po-zgonie), więc wystarczy jeden telefon.",
  },
  {
    nazwa: "Wybiły ścieki",
    slowa: ["dezynfekcja"],
    odpowiedz:
      "Najpierw [sprzątanie po zalaniu](/sprzatanie-po-zalaniu), potem [dezynfekcja](/dezynfekcja). Nie wchodź do wody, jeśli sięga gniazdek.",
  },
  {
    nazwa: "Ślady ugryzień po nocy",
    slowa: ["dezynsekcja"],
    odpowiedz:
      "To mogą być pluskwy albo pchły, a na nie pomaga [dezynsekcja](/dezynsekcja). Obejrzyj szwy materaca i szpary w ramie łóżka.",
  },
  {
    nazwa: "Robaki w kuchni",
    slowa: ["dezynsekcja"],
    odpowiedz:
      "Prusaki, karaluchy, rybiki i mrówki to sprawa dla [dezynsekcji](/dezynsekcja). Na jej stronie porównasz je na rysunkach.",
  },
  {
    nazwa: "Chrobotanie w ścianie",
    slowa: ["deratyzacja"],
    odpowiedz:
      "Najpewniej myszy albo szczury, czyli [deratyzacja](/deratyzacja). Zapamiętaj, w którym miejscu je słychać i o jakiej porze.",
  },
  {
    nazwa: "Odchody w piwnicy",
    slowa: ["deratyzacja", "dezynfekcja"],
    odpowiedz:
      "Jeśli zostawiły je gryzonie, zacznij od [deratyzacji](/deratyzacja). Potem sprzątanie i [dezynfekcja](/dezynfekcja). Nie zamiataj odchodów na sucho.",
  },
  {
    nazwa: "Brzydki zapach",
    slowa: [],
    odpowiedz:
      "Gdy źródło jest już sprzątnięte, a nadal czuć, pomaga [ozonowanie](/ozonowanie-i-dezodoryzacja). Nie należy do DDD, ale też się tym zajmujemy.",
  },
  {
    nazwa: "Nie wiem, co to",
    slowa: ["dezynfekcja", "dezynsekcja", "deratyzacja"],
    odpowiedz: "Zadzwoń pod [508 924 141](tel:+48508924141) i opisz, co widzisz lub słyszysz. Powiemy, od czego zacząć.",
  },
];
