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
    nazwa: "Sprzątanie po zalaniu",
    slug: "sprzatanie-po-zalaniu",
    opis: "Usuwamy wodę, sprzątamy i dezynfekujemy mieszkanie albo piwnicę. Zniszczone meble możemy wywieźć.",
    lokalnie: "[Po zalaniu](/sprzatanie-po-zalaniu) przyjeżdżamy do [Gliwic](/gliwice), [Katowic](/katowice), [Wrocławia](/wroclaw), [Zakopanego](/zakopane) i okolic. Sprzątamy też [po pożarze](/sprzatanie-po-pozarze), [po zgonie](/sprzatanie-po-zgonie) i przy [szkodach z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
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
        { typ: "tekst", tekst: "**Nie wchodź do wody, która sięga gniazdek albo przedłużaczy.** Wyłącz bezpieczniki, ale tylko wtedy, gdy skrzynka jest w suchym miejscu. Jeśli nie da się do niej dojść, zadzwoń do administracji budynku lub pogotowia energetycznego pod 991." },
        { typ: "tekst", tekst: "Potem zakręć główny zawór i powiadom sąsiadów z dołu. Zrób zdjęcia, zanim zaczniesz zbierać wodę. Przydadzą się przy zgłaszaniu szkody." },
      ],
    },
    {
      id: "jaka-woda",
      tytul: "Sprawdź, skąd jest woda",
      bloki: [
        { typ: "karty", karty: [
          { tytul: "Z rury lub wężyka", tekst: "Jest czysta. Jeśli zbierzesz ją od razu, często wystarczy wietrzenie." },
          { tytul: "Z pralki albo zmywarki", tekst: "Zawiera już brud i detergent. Po zebraniu umyj podłogę." },
          { tytul: "Z kanalizacji lub powodzi", tekst: "Niesie bakterie. Załóż kalosze, gumowe rękawice, fartuch i maseczkę, a dzieci i zwierzęta zabierz do innego pokoju. Podłogę najpierw umyj, potem zdezynfekuj. Zalaną kuchenkę lub piec gazowy musi sprawdzić gazownik. Dywany, materace i karton, które nią nasiąkły, zwykle nadają się tylko do wyrzucenia." },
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
        { typ: "tekst", tekst: "Odsuń meble od ścian, zdejmij listwy i otwieraj okna na oścież kilka razy dziennie. Zimą wietrz krótko i nie wyłączaj ogrzewania, bo wychłodzone ściany schną wolniej. W deszczowy dzień otwarte okno niewiele da." },
      ],
    },
    {
      id: "kiedy-osuszac",
      tytul: "Kiedy potrzebny jest osuszacz",
      bloki: [
        { typ: "tekst", tekst: "Podnieś jeden panel przy ścianie albo zajrzyj pod listwę. Mokra pianka lub krople pod spodem oznaczają, że podłoga sama nie wyschnie." },
        { typ: "lista", punkty: [
          "Woda stała kilka godzin albo dłużej.",
          "Panele się wybrzuszają, a deski skrzypią.",
          "Na ścianie widać linię wilgoci lub odchodzi farba.",
          "Mokra jest piwnica albo inne miejsce bez okna.",
          "Po kilku dniach nadal czuć stęchliznę.",
        ] },
        { typ: "tekst", tekst: "Osuszacz zabiera wodę z powietrza, a mur oddaje kolejną porcję. Dlatego okna mają być wtedy zamknięte. Trwa to zwykle od kilku dni do kilku tygodni, zależnie od grubości ścian i tego, ile wody w nie weszło." },
      ],
    },
    {
      id: "czy-juz-sucho",
      tytul: "Jak sprawdzić, czy już wyschło",
      bloki: [
        { typ: "tekst", tekst: "Dłoń nie wystarczy, bo ściana schnie od zewnątrz. Wilgotność mierzy się miernikiem, w kilku miejscach i na różnej wysokości, a wynik porównuje się z suchą ścianą w innym pokoju." },
        { typ: "tekst", tekst: "Nie maluj i nie układaj podłogi, dopóki pomiary się nie wyrównają. Zamknięta pod farbą albo panelami wilgoć wyjdzie później jako pleśń." },
      ],
    },
    {
      id: "przed-wyrzuceniem",
      tytul: "Zanim wyrzucisz zniszczone rzeczy",
      bloki: [
        { typ: "tekst", tekst: "Ubezpieczyciel może chcieć je zobaczyć. Sfotografuj każdą z osobna i zapytaj, czy możesz je wynieść. Zobacz też, [co zrobić przed sprzątaniem](/blog/ubezpieczenie-mieszkania-co-zrobic-przed-sprzataniem)." },
        { typ: "tekst", tekst: "Jeśli wody jest dużo albo wybiła kanalizacja, zadzwoń. Przy [sprzątaniu po zalaniu](/sprzatanie-po-zalaniu) usuwamy wodę, sprzątamy, robimy [dezynfekcję](/dezynfekcja) i wywozimy to, czego nie da się uratować." },
      ],
    },
  ],
  tytulPytan: "Pytania o zalane mieszkanie",
  pytania: [
    { pytanie: "Czy podkręcić ogrzewanie, żeby szybciej wyschło?", odpowiedz: "Utrzymuj normalną temperaturę pokojową. Samo ciepło bez wietrzenia lub osuszacza tylko podnosi wilgotność powietrza, a zbyt szybkie suszenie może wypaczyć drewno." },
    { pytanie: "Czy panele po zalaniu da się uratować?", odpowiedz: "Czasem tak, jeśli zdejmiesz je tego samego dnia i wysuszysz na płasko. Najpierw zrób zdjęcia i zapytaj ubezpieczyciela. Gdy krawędzie już spuchły, panele nie wrócą do poprzedniego kształtu i trzeba je wymienić." },
    { pytanie: "Co zrobić z meblami, które stały w wodzie?", odpowiedz: "Podłóż pod nogi klocki, opróżnij szafki i odsuń je od ściany. Lite drewno zwykle da się wysuszyć, a płyta wiórowa pęcznieje i traci nośność." },
    { pytanie: "Woda kapie z sufitu. Co zrobić najpierw?", odpowiedz: "Wyłącz prąd w tym pokoju, podstaw wiadro i zawiadom sąsiada z góry oraz administrację. Nie stawaj pod sufitem, który się wybrzusza, bo może spaść." },
    { pytanie: "Po jakim czasie od zalania pojawia się pleśń?", odpowiedz: "W wilgotnym i ciepłym miejscu może zacząć rosnąć już po 1 lub 2 dniach. Najpierw za meblami, pod panelami i za listwami, dlatego tam zajrzyj na początku." },
    { pytanie: "Kiedy można znowu włączyć prąd?", odpowiedz: "Gdy gniazdka i puszki są suche, a instalację obejrzał elektryk. Jeśli po włączeniu wybija bezpiecznik, wyłącz go i nie próbuj dalej." },
    { pytanie: "Ile schnie wylewka pod podłogą?", odpowiedz: "Zwykle kilka tygodni, a gruba jeszcze dłużej. Nową podłogę układaj dopiero po pomiarze wilgotności, bo z wierzchu wylewka wygląda na suchą znacznie wcześniej." },
  ],
};
