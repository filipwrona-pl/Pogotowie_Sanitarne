import dezynfekcja from "@/zdjecia/dezynfekcja-mieszkania.jpg";
import type { Artykul } from "./typy";

export const smiercWMieszkaniu: Artykul = {
  slug: "co-zrobic-po-smierci-bliskiej-osoby-w-mieszkaniu",
  tytul: "Co zrobić po śmierci bliskiej osoby w mieszkaniu",
  tytulGoogle: "Co zrobić po śmierci bliskiej osoby w mieszkaniu",
  opisGoogle:
    "Kogo wezwać, czego nie ruszać i ile masz czasu na formalności. Pogotowie Sanitarne sprząta po zgonach, tel. 508 924 141, codziennie 8–20.",
  wstep:
    "Kogo wezwać, czego nie ruszać i kiedy zająć się mieszkaniem.",
  skrot:
    "**Nie masz pewności, czy ta osoba żyje?** Dzwoń pod [112](tel:112), także po nagłej śmierci. Po długiej chorobie wezwij lekarza. Do przyjazdu lekarza albo policji nic nie sprzątaj.",
  temat: "Po zgonie",
  usluga: {
    nazwa: "Sprzątanie po zgonach",
    slug: "sprzatanie-po-zgonie",
    opis: "Sprzątamy i dezynfekujemy pokój, usuwamy zapach, a zniszczone rzeczy wywozimy. Możemy też opróżnić całe mieszkanie.",
    lokalnie: "Sprzątamy i dezynfekujemy mieszkania [po zgonie](/sprzatanie-po-zgonie) w [Gliwicach](/gliwice), [Katowicach](/katowice), [Wrocławiu](/wroclaw), [Zakopanem](/zakopane) i okolicach. Pomagamy też [po zalaniu](/sprzatanie-po-zalaniu) i [po pożarze](/sprzatanie-po-pozarze).",
  },
  sytuacja: "Ktoś zmarł w mieszkaniu",
  podTelefonem: "Sprzątanie po zgonie. To nie jest numer alarmowy 112.",
  nastepny: "mieszkanie-po-pozarze-od-czego-zaczac",
  data: "2026-12-23",
  zdjecie: dezynfekcja,
  alt: "Osoba w kombinezonie, masce i goglach pracuje z zamgławiaczem przy kanapie",
  kadr: "35% 8%",
  uklad: "os-czasu",
  rozdzialy: [
    {
      id: "kogo-wezwac",
      tytul: "Kogo wezwać",
      kiedy: "Od razu",
      bloki: [
        { typ: "tekst", tekst: "Pod numerem **112** dyspozytor powie, co robić do przyjazdu karetki." },
        { typ: "tekst", tekst: "Po długiej chorobie, gdy śmierci się spodziewano, zadzwoń do lekarza rodzinnego. Wieczorem, w nocy i w święta dzwoń do nocnej i świątecznej opieki zdrowotnej. Zapytaj, kto wystawi kartę zgonu, bo zależy to od miejscowości." },
        { typ: "tekst", tekst: "Gdy śmierć była nagła, przyczyna jest niejasna albo od zgonu minęło więcej czasu, zadzwoń pod 112. Przyjedzie policja." },
      ],
    },
    {
      id: "czego-nie-ruszac",
      tytul: "Czego nie ruszać przed przyjazdem służb",
      kiedy: "Do przyjazdu służb",
      bloki: [
        { typ: "tekst", tekst: "Zostaw pokój tak, jak go zastajesz, bo policja może chcieć go obejrzeć bez zmian." },
        { typ: "lista", punkty: [
          "Nie przenoś ciała i nie zmieniaj pościeli.",
          "Nie wyrzucaj leków ani opakowań. Lekarz może o nie zapytać.",
          "Nie myj podłogi, nie otwieraj okien i nie wynoś rzeczy z pokoju.",
          "Przygotuj dowód osobisty i dokumentację z leczenia, jeśli nie leżą w tym pokoju.",
        ] },
      ],
    },
    {
      id: "zaklad-pogrzebowy",
      tytul: "Zadzwoń do zakładu pogrzebowego",
      kiedy: "Gdy masz kartę zgonu",
      bloki: [
        { typ: "tekst", tekst: "Zakład wybiera rodzina. Zapytaj, kiedy może zabrać ciało, ile to kosztuje i jakie dokumenty przygotować." },
      ],
    },
    {
      id: "kiedy-mozna-wejsc",
      tytul: "Kiedy można wejść do mieszkania",
      kiedy: "Po wyjściu służb",
      bloki: [
        { typ: "tekst", tekst: "Jeśli policji nie było, możesz tam być cały czas." },
        { typ: "tekst", tekst: "Gdy była policja, zapytaj, czy mieszkanie jest już zwolnione i kto ma klucze. Zapisz numer sprawy i telefon jednostki. Jeśli drzwi są zaplombowane, nie zrywaj plomby." },
      ],
    },
    {
      id: "co-z-mieszkaniem",
      tytul: "Co zrobić z mieszkaniem",
      kiedy: "Tego samego dnia",
      bloki: [
        { typ: "tekst", tekst: "**Jeśli od śmierci minęło kilka dni, nie wchodź do tego pokoju i nie sprzątaj samodzielnie.** Płyny wsiąkają w materac i podłogę, a kontakt z nimi grozi zakażeniem. Zamknij drzwi, nie wietrz na klatkę schodową i zadzwoń po firmę, która robi [sprzątanie po zgonie](/sprzatanie-po-zgonie)." },
        { typ: "tekst", tekst: "Zakręć wodę i gaz, zabierz dokumenty i klucze, jeśli nie leżą w tym pokoju. Zwierzę ktoś musi wziąć do siebie jeszcze tego samego dnia." },
        { typ: "tekst", tekst: "Gdy ciało zabrano po kilku godzinach i nic nie zostało zabrudzone, zwykle wystarczy zmienić pościel, umyć pokój i go wywietrzyć." },
      ],
    },
    {
      id: "formalnosci",
      tytul: "Formalności, które mają termin",
      kiedy: "W ciągu 3 dni",
      bloki: [
        { typ: "tekst", tekst: "Zgon zgłasza się w urzędzie stanu cywilnego w miejscowości, w której nastąpił. [Masz na to 3 dni od wystawienia karty zgonu](https://www.gov.pl/web/gov/zglos-zgon), a przy chorobie zakaźnej 24 godziny od śmierci. Weź kartę zgonu, dowód zmarłego i swój." },
        { typ: "tekst", tekst: "Wniosek o zasiłek pogrzebowy składa się co do zasady w ciągu 12 miesięcy. [Od 1 stycznia 2026 roku zasiłek wynosi 7000 zł](https://www.gov.pl/web/rodzina/zasilek-pogrzebowy-z-wyzsza-kwota). Zachowaj rachunki za pogrzeb." },
      ],
    },
    {
      id: "rzeczy-zmarlego",
      tytul: "Zanim wyrzucisz rzeczy zmarłego",
      kiedy: "Przed opróżnieniem",
      bloki: [
        { typ: "tekst", tekst: "Przejrzyj szuflady, kieszenie i książki. Szukaj testamentu, umów, polis i numerów kont. Rzeczy należą do wszystkich spadkobierców, więc zanim coś wyrzucisz, zrób zdjęcia i uzgodnij to z rodziną." },
      ],
    },
    {
      id: "telefon-do-firmy",
      tytul: "Co powiedzieć firmie sprzątającej",
      kiedy: "Gdy potrzebujesz pomocy",
      bloki: [
        { typ: "tekst", tekst: "Podaj miejscowość, przybliżony czas od śmierci i wielkość pokoju. Powiedz też, czy trzeba [opróżnić całe mieszkanie](/oproznianie-mieszkan-i-pustostanow). Szczegółów nie musisz opisywać." },
      ],
    },
  ],
  tytulPytan: "Pytania po śmierci bliskiej osoby",
  pytania: [
    { pytanie: "Co zrobić, gdy bliski nie otwiera drzwi, a nie mam kluczy?", odpowiedz: "Zadzwoń pod 112 i powiedz, kiedy ostatnio był z nim kontakt i czy choruje. Służby zdecydują, czy trzeba otworzyć mieszkanie. Nie wyważaj drzwi samodzielnie." },
    { pytanie: "Bliski zmarł w innym mieście. Gdzie zgłosić zgon?", odpowiedz: "W urzędzie stanu cywilnego w mieście, w którym zmarł, a nie tam, gdzie był zameldowany. Możesz to zrobić także przez pełnomocnika." },
    { pytanie: "Sąsiad nie żyje od kilku dni. Co robić?", odpowiedz: "Wyjdź z mieszkania, niczego nie dotykaj i zadzwoń pod 112. Poczekaj na policję w pobliżu i nie wpuszczaj innych do środka." },
    { pytanie: "Czy zapach po zgonie sam zniknie?", odpowiedz: "Nie, jeśli płyny wsiąkły w materac, podłogę lub ścianę. Trzeba usunąć zabrudzony materiał, a potem zdezynfekować pokój." },
    { pytanie: "Co zrobić z lekami po zmarłym?", odpowiedz: "Zachowaj je do przyjazdu lekarza lub policji. Potem oddaj je do apteki z pojemnikiem na przeterminowane leki albo do punktu zbiórki odpadów (PSZOK). Nie wyrzucaj ich do kosza ani toalety." },
  ],
};
