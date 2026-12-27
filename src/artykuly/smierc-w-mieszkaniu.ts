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
    nazwa: "Sprzątanie po zgonie",
    slug: "sprzatanie-po-zgonie",
    opis: "Sprzątamy i dezynfekujemy pokój, usuwamy zapach, a zniszczone rzeczy wywozimy. Możemy też opróżnić całe mieszkanie.",
    lokalnie: "Sprzątamy i dezynfekujemy mieszkania [po zgonie](/sprzatanie-po-zgonie) w [Gliwicach](/gliwice), [Katowicach](/katowice), [Wrocławiu](/wroclaw), [Zakopanem](/zakopane) i okolicach. Pomagamy też [po zalaniu](/sprzatanie-po-zalaniu) i [po pożarze](/sprzatanie-po-pozarze) oraz przy [szkodach z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
  },
  sytuacja: "Ktoś zmarł w mieszkaniu",
  podTelefonem: "Sprzątanie po zgonie. To nie jest numer alarmowy 112.",
  nastepny: "ubezpieczenie-mieszkania-co-zrobic-przed-sprzataniem",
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
        { typ: "tekst", tekst: "**Nie masz pewności, czy ta osoba żyje? Dzwoń od razu pod 112.** Dyspozytor powie, co robić do przyjazdu karetki." },
        { typ: "tekst", tekst: "Jeśli bliski długo chorował i śmierci się spodziewano, w godzinach pracy przychodni zadzwoń do jego lekarza rodzinnego. Wieczorem, w nocy i w święta dzwoń do nocnej i świątecznej opieki zdrowotnej. Zapytaj, kto przyjedzie i kto wystawi kartę zgonu, bo zależy to od miejscowości." },
        { typ: "tekst", tekst: "Gdy śmierć była nagła, przyczyna jest niejasna albo od zgonu minęło więcej czasu, zadzwoń pod 112. Przyjedzie policja, a o dalszych krokach może zdecydować prokurator." },
      ],
    },
    {
      id: "czego-nie-ruszac",
      tytul: "Czego nie ruszać przed przyjazdem służb",
      kiedy: "Do przyjazdu służb",
      bloki: [
        { typ: "tekst", tekst: "Zostaw pokój tak, jak go zastajesz. Policja może chcieć zobaczyć miejsce bez zmian, nawet jeśli nic nie wskazuje na przestępstwo." },
        { typ: "lista", punkty: [
          "Nie przenoś ciała i nie zmieniaj pościeli.",
          "Nie wyrzucaj leków ani opakowań. Lekarz może o nie zapytać.",
          "Nie myj podłogi i nie wynoś rzeczy z pokoju.",
          "Przygotuj dowód osobisty zmarłego i dokumentację z leczenia, jeśli nie leżą w tym pokoju.",
        ] },
      ],
    },
    {
      id: "zaklad-pogrzebowy",
      tytul: "Zadzwoń do zakładu pogrzebowego",
      kiedy: "Gdy masz kartę zgonu",
      bloki: [
        { typ: "tekst", tekst: "Zakład pogrzebowy wybiera rodzina. Zapytaj, kiedy może zabrać ciało, ile to kosztuje i jakie dokumenty przygotować." },
        { typ: "tekst", tekst: "Jeśli na miejscu jest policja lub prokurator, zapytaj, kto zabierze ciało i dokąd." },
      ],
    },
    {
      id: "kiedy-mozna-wejsc",
      tytul: "Kiedy można wejść do mieszkania",
      kiedy: "Po wyjściu służb",
      bloki: [
        { typ: "tekst", tekst: "Jeśli lekarz wystawił kartę zgonu, a policji nie było, możesz tam być cały czas. Po odebraniu ciała przez zakład pogrzebowy możesz zacząć sprzątać, jeśli nic nie zostało zabrudzone." },
        { typ: "tekst", tekst: "Gdy była policja, zapytaj funkcjonariusza, czy mieszkanie jest już zwolnione i kto ma klucze. Zapisz jego nazwisko, numer telefonu jednostki i numer sprawy. Jeśli drzwi są zaplombowane, nie zrywaj plomby. O zgodę na wejście pytaj w jednostce, która prowadzi sprawę." },
      ],
    },
    {
      id: "co-z-mieszkaniem",
      tytul: "Co zrobić z mieszkaniem",
      kiedy: "Tego samego dnia",
      bloki: [
        { typ: "tekst", tekst: "**Jeśli od śmierci minęło kilka dni, nie wchodź do tego pokoju i nie sprzątaj samodzielnie.** Płyny wsiąkają w materac, podłogę, a czasem w wylewkę pod nią. Zapach wraca, dopóki zabrudzony materiał nie zostanie usunięty, a kontakt z nim grozi zakażeniem. Zamknij drzwi do pokoju, nie wietrz mieszkania na klatkę schodową i zadzwoń po firmę, która zajmuje się [sprzątaniem po zgonie](/sprzatanie-po-zgonie)." },
        { typ: "tekst", tekst: "Są sprawy, które nie mogą czekać. Zakręć wodę i gaz, a dokumenty, pieniądze i klucze zabierz, jeśli nie leżą w tym pokoju. Gdy zmarły miał zwierzę, ktoś musi je zabrać jeszcze tego samego dnia." },
        { typ: "tekst", tekst: "Gdy ciało zabrano po kilku godzinach i nic nie zostało zabrudzone, zwykle wystarczy zmiana pościeli, umycie pokoju i wietrzenie. Wyrzuć też jedzenie z lodówki." },
      ],
    },
    {
      id: "formalnosci",
      tytul: "Formalności, które mają termin",
      kiedy: "W ciągu 3 dni",
      bloki: [
        { typ: "tekst", tekst: "Zgon zgłasza się w urzędzie stanu cywilnego w miejscowości, w której nastąpił. [Masz na to 3 dni od wystawienia karty zgonu](https://www.gov.pl/web/gov/zglos-zgon), a przy chorobie zakaźnej 24 godziny od śmierci. Weź kartę zgonu, dowód osobisty zmarłego i swój. Zgłoszenie jest bezpłatne, dostaniesz też jeden bezpłatny odpis aktu zgonu." },
        { typ: "tekst", tekst: "Na zasiłek pogrzebowy jest więcej czasu, co do zasady 12 miesięcy od śmierci. [Od 1 stycznia 2026 roku wynosi 7000 zł](https://www.gov.pl/web/rodzina/zasilek-pogrzebowy-z-wyzsza-kwota). Zachowaj rachunki za pogrzeb, bo będą potrzebne do wniosku." },
      ],
    },
    {
      id: "rzeczy-zmarlego",
      tytul: "Zanim wyrzucisz rzeczy zmarłego",
      kiedy: "Przed opróżnieniem",
      bloki: [
        { typ: "tekst", tekst: "Przejrzyj szuflady, kieszenie i książki. Szukaj testamentu, umów, polis, aktów własności i numerów kont. Rzeczy należą do wszystkich spadkobierców, więc zanim coś oddasz lub wyrzucisz, uzgodnij to z rodziną. Zrób też zdjęcia pokojów, zanim cokolwiek z nich zniknie." },
        { typ: "tekst", tekst: "Jeśli mieszkanie było ubezpieczone, odłóż polisę i sprawdź, [co przygotować dla ubezpieczyciela](/blog/ubezpieczenie-mieszkania-co-zrobic-przed-sprzataniem)." },
      ],
    },
    {
      id: "telefon-do-firmy",
      tytul: "Co powiedzieć firmie sprzątającej",
      kiedy: "Gdy potrzebujesz pomocy",
      bloki: [
        { typ: "tekst", tekst: "Nie musisz opisywać wszystkiego ze szczegółami. Wystarczy miejscowość, przybliżony czas od śmierci, wielkość pokoju i to, czy ma zostać też [opróżnione całe mieszkanie](/oproznianie-mieszkan-i-pustostanow). Na tej podstawie firma powie, co trzeba zrobić i jakiego kosztu się spodziewać." },
      ],
    },
  ],
  tytulPytan: "Pytania po śmierci bliskiej osoby",
  pytania: [
    { pytanie: "Czy mogę otworzyć okno, zanim przyjedzie policja?", odpowiedz: "Lepiej zostaw okna tak, jak były. Jeśli zapach jest nie do zniesienia, wyjdź z mieszkania i poczekaj na zewnątrz." },
    { pytanie: "Co zrobić, gdy bliski nie otwiera drzwi, a nie mam kluczy?", odpowiedz: "Zadzwoń pod 112 i powiedz, kiedy ostatnio był z nim kontakt i czy choruje. Służby zdecydują, czy trzeba otworzyć mieszkanie. Nie wyważaj drzwi samodzielnie." },
    { pytanie: "Bliski zmarł w innym mieście. Gdzie zgłosić zgon?", odpowiedz: "W urzędzie stanu cywilnego w mieście, w którym zmarł, a nie tam, gdzie był zameldowany. Możesz to zrobić także przez pełnomocnika." },
    { pytanie: "Sąsiad nie żyje od kilku dni. Co robić?", odpowiedz: "Wyjdź z mieszkania, niczego nie dotykaj i zadzwoń pod 112. Poczekaj na policję w pobliżu i nie wpuszczaj innych do środka." },
    { pytanie: "Czy zapach po zgonie sam zniknie?", odpowiedz: "Nie, jeśli płyny wsiąkły w materac, podłogę lub ścianę. Wietrzenie pomaga na chwilę. Trzeba usunąć zabrudzony materiał, a potem zdezynfekować pokój." },
    { pytanie: "Co zrobić z lekami po zmarłym?", odpowiedz: "Zachowaj je do przyjazdu lekarza lub policji. Potem oddaj je do apteki z pojemnikiem na przeterminowane leki albo do punktu zbiórki odpadów (PSZOK). Nie wyrzucaj ich do kosza ani toalety." },
    { pytanie: "Ile dni wolnego w pracy przysługuje po śmierci bliskiej osoby?", odpowiedz: "Na umowie o pracę 2 dni po śmierci małżonka, dziecka, rodzica, ojczyma lub macochy. Po śmierci rodzeństwa, teściów i dziadków 1 dzień. Wolne jest płatne." },
  ],
};
