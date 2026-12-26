// Znaki, które człowiek zaznacza, i usługi ułożone w kolejności prac.
export type Znak = "polisa" | "zgon" | "woda" | "rzeczy" | "pozar" | "brud";

type Krok = {
  znak: Znak;
  slug: string;
  przycisk: string;
  kiedy: string; // widać, gdy usługa nie jest wybrana
  dlaczego: (jest: (z: Znak) => boolean) => string;
};

// Kolejność tablicy to kolejność prac w mieszkaniu.
export const KROKI: Krok[] = [
  {
    znak: "polisa",
    slug: "sprzatanie-z-ubezpieczenia",
    przycisk: "Mieszkanie ma polisę",
    kiedy: "Gdy szkoda idzie z polisy",
    dlaczego: (jest) => {
      if (jest("woda")) return "Zrób zdjęcia i zgłoś szkodę. Wody nie musisz zostawiać do oględzin, zbierz ją zaraz po zdjęciach.";
      if (!jest("zgon") && !jest("pozar") && (jest("rzeczy") || jest("brud")))
        return "Zapytaj ubezpieczyciela, czy polisa w ogóle obejmuje takie sprzątanie.";
      return "Zrób zdjęcia, zgłoś szkodę i zaczekaj, aż ubezpieczyciel pozwoli sprzątać.";
    },
  },
  {
    znak: "zgon",
    slug: "sprzatanie-po-zgonie",
    przycisk: "Ktoś zmarł",
    kiedy: "Także po samobójstwie",
    dlaczego: (jest) =>
      jest("woda") || jest("rzeczy") || jest("pozar") || jest("brud")
        ? "Zaczynamy od dezynfekcji miejsca, w którym doszło do zgonu. Potem można bezpiecznie pracować obok."
        : "Sprzątamy i dezynfekujemy pokój albo całe mieszkanie, a na końcu usuwamy zapach.",
  },
  {
    znak: "woda",
    slug: "sprzatanie-po-zalaniu",
    przycisk: "Jest woda",
    kiedy: "Po awarii, ulewie albo ściekach",
    dlaczego: (jest) =>
      jest("pozar")
        ? "Woda z gaszenia wsiąka w podłogę i ściany, dlatego zbieramy ją przed usuwaniem sadzy."
        : "Zbieramy wodę, zanim wejdzie głębiej w podłogę i ściany. Po ściekach także dezynfekujemy.",
  },
  {
    znak: "rzeczy",
    slug: "sprzatanie-po-zbieraczach",
    przycisk: "Jest pełno rzeczy",
    kiedy: "Mieszkanie zagracone lub zaniedbane",
    dlaczego: (jest) => {
      if (jest("pozar")) return "Wynosimy rzeczy, żeby dostać się do sadzy na ścianach. Dokumenty i pamiątki odkładamy.";
      if (jest("woda")) return "Wynosimy to, co namokło, i odsłaniamy podłogę. Dokumenty i pamiątki odkładamy.";
      return "Odkładamy dokumenty i pamiątki, a resztę wynosimy. Dopiero wtedy da się umyć podłogę.";
    },
  },
  {
    znak: "pozar",
    slug: "sprzatanie-po-pozarze",
    przycisk: "Był pożar",
    kiedy: "Także gdy doszedł tylko dym",
    dlaczego: () => "Zbieramy sadzę ze ścian, sufitu i mebli, a potem usuwamy zapach spalenizny.",
  },
  {
    znak: "brud",
    slug: "specjalistyczne-doczyszczanie",
    przycisk: "Brud nie schodzi",
    kiedy: "Podłogi, płytki, fugi i łazienki",
    dlaczego: (jest) =>
      KROKI.some((k) => k.znak !== "brud" && k.znak !== "polisa" && jest(k.znak))
        ? "Podłogi, płytki i fugi zostawiamy na koniec, żeby nie zabrudziły się drugi raz."
        : "Doczyszczamy podłogi, płytki i fugi, z którymi nie radzi sobie zwykłe mycie.",
  },
];

export const PRZYKLAD: Znak[] = ["polisa", "woda", "pozar"];
