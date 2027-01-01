import osuszacz from "@/zdjecia/osuszacz-poziomo.jpg";
import type { Artykul } from "./typy";

export const zalaneMieszkanie: Artykul = {
  slug: "zalane-mieszkanie-wietrzyc-czy-osuszac",
  tytul: "Zalane mieszkanie: kiedy wystarczy wietrzenie, a kiedy trzeba osuszać",
  tytulGoogle: "Zalane mieszkanie: wietrzyć czy osuszać?",
  opisGoogle:
    "Jak sprawdzić, czy woda weszła pod podłogę, i kiedy wietrzenie nie wystarczy. Pogotowie Sanitarne sprząta i dezynfekuje po zalaniu, tel. 508 924 141.",
  wstep:
    "Sucha w dotyku podłoga potrafi być mokra od spodu. Sprawdzisz to, gdy podniesiesz jeden panel albo zajrzysz pod listwę.",
  skrot:
    "Wietrzenie wystarczy, gdy woda była czysta, szybko ją zebrano i nie weszła pod podłogę ani w ściany. W innych przypadkach potrzebne są osuszacze, a po ściekach także dezynfekcja.",
  temat: "Po zalaniu",
  usluga: {
    nazwa: "Sprzątanie po zalaniach",
    slug: "sprzatanie-po-zalaniu",
    opis: "Usuwamy wodę, sprzątamy i dezynfekujemy mieszkanie albo piwnicę. Zniszczone meble możemy wywieźć.",
    lokalnie: "[Po zalaniu](/sprzatanie-po-zalaniu) przyjeżdżamy do [Gliwic](/gliwice), [Katowic](/katowice), [Wrocławia](/wroclaw), [Zakopanego](/zakopane) i okolic. Sprzątamy też [po pożarze](/sprzatanie-po-pozarze) i [po zgonie](/sprzatanie-po-zgonie).",
  },
  sytuacja: "Zalało mieszkanie lub piwnicę",
  podTelefonem: "Usuwanie wody, sprzątanie i dezynfekcja.",
  nastepny: "co-zrobic-po-smierci-bliskiej-osoby-w-mieszkaniu",
  data: "2026-12-23",
  zdjecie: osuszacz,
  alt: "Żółto-czarny osuszacz powietrza pracuje w piwnicy",
  kadr: "50% 50%",
  uklad: "poziom-wody",
  rozdzialy: [
    {
      id: "prad-i-woda",
      tytul: "Najpierw prąd i zawór",
      bloki: [
        { typ: "tekst", tekst: "**Nie wchodź do wody, która sięga gniazdek albo przedłużaczy.** Wyłącz bezpieczniki, jeśli skrzynka jest w suchym miejscu. Jeśli nie, zadzwoń do pogotowia energetycznego pod 991." },
        { typ: "tekst", tekst: "Potem zakręć główny zawór, powiadom sąsiadów z dołu i zrób zdjęcia do zgłoszenia szkody." },
      ],
    },
    {
      id: "jaka-woda",
      tytul: "Sprawdź, skąd jest woda",
      bloki: [
        { typ: "karty", karty: [
          { tytul: "Z rury lub wężyka", tekst: "Jest czysta. Jeśli zbierzesz ją od razu, często wystarczy wietrzenie." },
          { tytul: "Z pralki albo zmywarki", tekst: "Zawiera już brud i detergent. Po zebraniu umyj podłogę." },
          { tytul: "Z kanalizacji lub powodzi", tekst: "Niesie bakterie. Załóż kalosze, gumowe rękawice i maseczkę, a dzieci i zwierzęta zabierz do innego pokoju. Podłogę umyj, potem zdezynfekuj. Zalaną kuchenkę lub piec gazowy musi sprawdzić gazownik. Nasiąknięte dywany i materace zwykle trzeba wyrzucić." },
        ] },
      ],
    },
    {
      id: "kiedy-wietrzyc",
      tytul: "Kiedy wystarczy wietrzenie",
      bloki: [
        { typ: "lista", punkty: [
          "Woda była czysta i zebrano ją od razu.",
          "Zalane są płytki albo inna szczelna podłoga.",
          "Ściany są suche tuż nad listwami.",
          "Meble nie stały w wodzie.",
        ] },
        { typ: "tekst", tekst: "Odsuń meble, zdejmij listwy i otwieraj okna na oścież kilka razy dziennie. Zimą wietrz krótko i nie wyłączaj ogrzewania." },
      ],
    },
    {
      id: "kiedy-osuszac",
      tytul: "Kiedy potrzebny jest osuszacz",
      bloki: [
        { typ: "tekst", tekst: "Podnieś jeden panel przy ścianie albo zajrzyj pod listwę. Jeśli pod spodem jest mokro, podłoga sama nie wyschnie." },
        { typ: "lista", punkty: [
          "Woda stała kilka godzin albo dłużej.",
          "Panele się wybrzuszają, a deski skrzypią.",
          "Na ścianie widać linię wilgoci lub odchodzi farba.",
          "Mokra jest piwnica albo inne miejsce bez okna.",
          "Po kilku dniach nadal czuć stęchliznę.",
        ] },
        { typ: "tekst", tekst: "Gdy pracuje osuszacz, okna mają być zamknięte. Trwa to zwykle od kilku dni do kilku tygodni." },
      ],
    },
    {
      id: "czy-juz-sucho",
      tytul: "Jak sprawdzić, czy już wyschło",
      bloki: [
        { typ: "tekst", tekst: "Ściana schnie od zewnątrz, więc dłoń nie wystarczy. Wilgotność mierzy się w kilku miejscach i porównuje z suchą ścianą w innym pokoju." },
        { typ: "tekst", tekst: "Nie maluj i nie układaj podłogi, dopóki pomiary się nie wyrównają. Wylewka schnie zwykle kilka tygodni, a zamknięta pod panelami wilgoć wyjdzie później jako pleśń." },
      ],
    },
    {
      id: "przed-wyrzuceniem",
      tytul: "Zanim wyrzucisz zniszczone rzeczy",
      bloki: [
        { typ: "tekst", tekst: "Sfotografuj każdą rzecz i zapytaj ubezpieczyciela, czy możesz je wynieść." },
        { typ: "tekst", tekst: "Jeśli wody jest dużo albo wybiła kanalizacja, zadzwoń. Przy [sprzątaniu po zalaniu](/sprzatanie-po-zalaniu) zbieramy wodę, sprzątamy, robimy [dezynfekcję](/dezynfekcja) i wywozimy zniszczone rzeczy." },
      ],
    },
  ],
  tytulPytan: "Pytania o zalane mieszkanie",
  pytania: [
    { pytanie: "Czy panele po zalaniu da się uratować?", odpowiedz: "Czasem tak, jeśli zdejmiesz je tego samego dnia i wysuszysz na płasko. Gdy krawędzie spuchły, trzeba je wymienić." },
    { pytanie: "Co zrobić z meblami, które stały w wodzie?", odpowiedz: "Podłóż pod nogi klocki, opróżnij szafki i odsuń je od ściany. Lite drewno zwykle da się wysuszyć, a płyta wiórowa pęcznieje i traci nośność." },
    { pytanie: "Woda kapie z sufitu. Co zrobić najpierw?", odpowiedz: "Wyłącz prąd w tym pokoju, podstaw wiadro i zawiadom sąsiada z góry oraz administrację. Nie stawaj pod sufitem, który się wybrzusza, bo może spaść." },
    { pytanie: "Po jakim czasie od zalania pojawia się pleśń?", odpowiedz: "W wilgotnym i ciepłym miejscu już po 1 lub 2 dniach, najpierw za meblami, pod panelami i za listwami." },
    { pytanie: "Kiedy można znowu włączyć prąd?", odpowiedz: "Gdy gniazdka i puszki są suche, a instalację obejrzał elektryk. Jeśli po włączeniu wybija bezpiecznik, wyłącz go i nie próbuj dalej." },
  ],
};
