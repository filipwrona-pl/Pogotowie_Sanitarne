import type { StaticImageData } from "next/image";
import karmnik from "@/zdjecia/karmnik-deratyzacja.jpg";
import osuszacz from "@/zdjecia/osuszacz-poziomo.jpg";
import gabaryty from "@/zdjecia/wywoz-gabarytow.jpg";
import elewacja from "@/zdjecia/mycie-elewacji-wiezowca.jpg";
import ladowiskoPrzed from "@/zdjecia/odsniezanie-ladowiska-przed.jpg";
import ladowiskoPo from "@/zdjecia/odsniezanie-ladowiska-po.jpg";
import parapetPrzed from "@/zdjecia/parapet-odchody-przed.jpg";
import parapetPo from "@/zdjecia/parapet-odchody-po.jpg";
import wiataPrzed from "@/zdjecia/wiata-meble-przed.jpg";
import wiataPo from "@/zdjecia/wiata-meble-po.jpg";

export const firma = {
  nazwa: "Pogotowie Sanitarne",
  telefon: "508 924 141",
  telefonHref: "tel:+48508924141",
  biuro: ["32 230 92 34", "505 847 831"],
  email: "biuro@pogotowiesanitarne.pl",
  godziny: "Codziennie 8–20",
  odRoku: 2009,
  nip: "631 259 33 78",
  fixlyUrl: "https://fixly.pl/profil/kx5fi4am",
  fixlyOcena: "4,9",
  fixlyOpinie: 87,
  // Dzień ostatniego sprawdzenia danych w sekcji „Fakty o firmie”.
  faktyZDnia: "2026-12-26",
  emailOferty: "oferty@pogotowiesanitarne.pl",
  // Adresy siedziby i oddziałów.
  biura: [
    { nazwa: "Siedziba firmy", ulica: "ul. Tarnogórska 10", miasto: "44-102 Gliwice" },
    { nazwa: "Oddział małopolski", ulica: "ul. Orkana 2", miasto: "34-500 Zakopane" },
    { nazwa: "Oddział dolnośląski", ulica: "ul. Św. Mikołaja 8", miasto: "50-529 Wrocław" },
  ],
};

export type Usluga = { nazwa: string; slug: string; opis: string };
// Grupa z własną stroną ma slug i krótką nazwę do okruszków.
export type Grupa = {
  nazwa: string;
  slug?: string;
  krotkaNazwa?: string;
  krotko: string;
  zdjecie: StaticImageData;
  alt: string;
  uslugi: Usluga[];
};

export const grupyUslug: Grupa[] = [
  {
    nazwa: "Sprzątanie specjalistyczne",
    slug: "sprzatanie-specjalistyczne",
    krotko: "Po zgonie, zalaniu i pożarze",
    zdjecie: osuszacz,
    alt: "Osuszacz pracujący w piwnicy",
    uslugi: [
      { nazwa: "Sprzątanie po zgonie", slug: "sprzatanie-po-zgonie", opis: "Sprzątanie, dezynfekcja i usunięcie zapachu" },
      { nazwa: "Sprzątanie po zalaniu", slug: "sprzatanie-po-zalaniu", opis: "Usunięcie wody, sprzątanie i dezynfekcja" },
      { nazwa: "Sprzątanie po pożarze", slug: "sprzatanie-po-pozarze", opis: "Sadza i zapach spalenizny" },
      { nazwa: "Sprzątanie z ubezpieczenia", slug: "sprzatanie-z-ubezpieczenia", opis: "Po zgonie, zalaniu i pożarze" },
      { nazwa: "Sprzątanie po zbieraczach", slug: "sprzatanie-po-zbieraczach", opis: "Mieszkania zagracone i zaniedbane" },
      { nazwa: "Specjalistyczne doczyszczanie", slug: "specjalistyczne-doczyszczanie", opis: "Mocno zabrudzone powierzchnie" },
    ],
  },
  {
    nazwa: "Dezynfekcja, dezynsekcja, deratyzacja",
    slug: "uslugi-ddd",
    krotkaNazwa: "Usługi DDD",
    krotko: "Owady, gryzonie, zapachy",
    zdjecie: karmnik,
    alt: "Karmnik deratyzacyjny przy ścianie w piwnicy",
    uslugi: [
      { nazwa: "Dezynfekcja", slug: "dezynfekcja", opis: "Mieszkania i całe budynki" },
      { nazwa: "Dezynsekcja", slug: "dezynsekcja", opis: "Pluskwy, karaluchy, prusaki, pchły i mrówki" },
      { nazwa: "Deratyzacja", slug: "deratyzacja", opis: "Myszy i szczury w domu i w firmie" },
      { nazwa: "Ozonowanie i dezodoryzacja", slug: "ozonowanie-i-dezodoryzacja", opis: "Uporczywe zapachy w pomieszczeniach" },
    ],
  },
  {
    nazwa: "Odpady i opróżnianie",
    krotko: "Wynosimy i wywozimy",
    zdjecie: gabaryty,
    alt: "Dwie osoby ładują skrzynię z meblami do busa",
    uslugi: [
      { nazwa: "Wywóz odpadów", slug: "wywoz-odpadow", opis: "Stare meble i odpady wielkogabarytowe" },
      { nazwa: "Opróżnianie mieszkań i pustostanów", slug: "oproznianie-mieszkan-i-pustostanow", opis: "Mieszkania, piwnice, strychy i garaże" },
    ],
  },
  {
    nazwa: "Budynki i wspólnoty",
    slug: "budynki-i-wspolnoty",
    krotko: "Dla zarządców i właścicieli",
    zdjecie: elewacja,
    alt: "Pracownicy na linach przy elewacji wieżowca",
    uslugi: [
      { nazwa: "Zabezpieczenie przed gołębiami", slug: "zabezpieczenie-przed-ptactwem", opis: "Czyszczenie, siatki i kolce" },
      { nazwa: "Czyszczenie rynien", slug: "czyszczenie-rynien", opis: "Czyszczenie i udrażnianie" },
      { nazwa: "Mycie okien nieotwieranych", slug: "mycie-okien-nieotwieranych", opis: "Okna, których nie da się otworzyć" },
      { nazwa: "Odśnieżanie dachów", slug: "odsniezanie-dachow", opis: "Śnieg, sople i nawisy" },
      { nazwa: "Usuwanie graffiti", slug: "usuwanie-graffiti", opis: "Z elewacji budynków" },
    ],
  },
];

export const sytuacje = [
  { tytul: "Ktoś zmarł w mieszkaniu", opis: "Sprzątanie, dezynfekcja i usunięcie zapachu.", slug: "sprzatanie-po-zgonie", ikona: "zgon", glowna: true },
  { tytul: "Zalało mieszkanie lub piwnicę", opis: "Usunięcie wody, sprzątanie i dezynfekcja.", slug: "sprzatanie-po-zalaniu", ikona: "woda", glowna: true },
  { tytul: "Był pożar", opis: "Sprzątanie sadzy i usunięcie zapachu spalenizny.", slug: "sprzatanie-po-pozarze", ikona: "ogien", glowna: true },
  { tytul: "Owady albo gryzonie", opis: "Dezynsekcja i deratyzacja.", slug: "dezynsekcja", ikona: "owad", glowna: false },
  { tytul: "Gołębie brudzą budynek", opis: "Czyszczenie i zabezpieczenie siatką lub kolcami.", slug: "zabezpieczenie-przed-ptactwem", ikona: "ptak", glowna: false },
  { tytul: "Mieszkanie do opróżnienia", opis: "Wynosimy, sprzątamy i wywozimy odpady.", slug: "oproznianie-mieszkan-i-pustostanow", ikona: "pudlo", glowna: false },
] as const;

export const realizacje = [
  {
    tytul: "Odśnieżanie lądowiska",
    krotko: "Lądowisko",
    usluga: "odsniezanie-dachow",
    opis: "Zebraliśmy śnieg z lądowiska dla śmigłowców na dachu budynku.",
    przed: ladowiskoPrzed,
    po: ladowiskoPo,
    altPrzed: "Lądowisko dla śmigłowców na dachu budynku przykryte śniegiem",
    altPo: "To samo lądowisko po odśnieżeniu, z widocznymi oznaczeniami",
  },
  {
    tytul: "Parapet pod gołębiami",
    krotko: "Parapet",
    usluga: "zabezpieczenie-przed-ptactwem",
    opis: "Usunęliśmy odchody, umyliśmy parapet i założyliśmy kolce przeciw gołębiom.",
    przed: parapetPrzed,
    po: parapetPo,
    altPrzed: "Parapet pokryty ptasimi odchodami",
    altPo: "Czysty parapet z kolcami przeciw gołębiom",
  },
  {
    tytul: "Wiata pełna starych mebli",
    krotko: "Wiata",
    usluga: "wywoz-odpadow",
    opis: "Wywieźliśmy części kanapy, materac, fotel i worki ze śmieciami.",
    przed: wiataPrzed,
    po: wiataPo,
    altPrzed: "Wiata śmietnikowa zawalona częściami kanapy, materacem i workami",
    altPo: "Ta sama wiata śmietnikowa po wywiezieniu mebli i śmieci",
  },
];

// Opinie z Fixly od 2025 roku o usługach, które firma świadczy dziś,
// od najnowszej. Treść dosłownie, z literówkami autorów.
export const opinie = [
  { tresc: "Polecam, profesjonalne czyszczenie balkonu po gołębiach i montaż siatki", autor: "Józek", miasto: "Katowice", usluga: "Zabezpieczenie przed ptakami", data: "listopad 2026" },
  { tresc: "Bardzo dobrze posprzątane, szybko, dokładnie. Polecam!", autor: "Agnieszka", miasto: "Katowice", usluga: "Sprzątanie", data: "wrzesień 2026" },
  { tresc: "Bardzo profesjonalne podejście do zlecenia", autor: "Bartłomiej", miasto: "Przemyśl", usluga: "Dezynsekcja", data: "lipiec 2026" },
  { tresc: "Calosc bardzo sprawnie i sympatycznie. Bardzo dziekuje!", autor: "Kasia", miasto: "Warszawa", usluga: "Dezynfekcja", data: "maj 2026" },
  { tresc: "Polecam firmę, już drugi raz wykonuję dla nas na innym punkcie robotę. Szybkie terminy i bardzo dobra obsługa. Polecam.", autor: "Alicja", miasto: "Piotrków Trybunalski", usluga: "Deratyzacja", data: "marzec 2026" },
  { tresc: "Panowie Mateusz i Patryk bardzo profesjonalni. Polecam", autor: "Ewa", miasto: "Chorzów", usluga: "Prace na wysokości", data: "marzec 2026" },
  { tresc: "Usługa wykonana bardzo profesjonalnie, a co ważne w bardzo dogodnej cenie. Konkurencja nie ma podejścia do tej firmy. Polecam w 100%!", autor: "Wojtek", miasto: "Katowice", usluga: "Sprzątanie", data: "marzec 2026" },
  { tresc: "Usługa wykonana w ten sam dzień. Pan Marcin bardzo dyskretny i profesjonalny. Znalazł u nas, gdzie jest problem. Udzielona gwarancja. Bardzo profesjonalnym sprzętem dysponują. Polecam!", autor: "Jola", miasto: "Bytom", usluga: "Dezynsekcja", data: "luty 2026" },
  { tresc: "Polecam serdecznie. Miło, rzeczowo, konkretnie.", autor: "Agnieszka", miasto: "Jastrzębie-Zdrój", usluga: "Dezynsekcja", data: "luty 2026" },
];

// Prawdziwa opinia sprzed 2025 roku, tylko na podstronach.
export const opinieStarsze = [
  { tresc: "Chłopaki bardzo kontaktowe, dyspozycyjne i skuteczne w przystępnych cenach. Czego więcej chcieć?", autor: "Aneta", miasto: "Katowice", usluga: "Deratyzacja", data: "październik 2024" },
];

// Opinia na pierwszym ekranie: o sprzątaniu, z jednego z czterech głównych miast.
export const opiniaGlowna =
  opinie.find((o) => o.usluga === "Sprzątanie" && o.miasto === "Katowice") ?? opinie[0];

export const miasta = [
  { nazwa: "Gliwice", slug: "gliwice", opis: "Oddział firmy" },
  { nazwa: "Katowice", slug: "katowice", opis: "Dojeżdżamy na zlecenia" },
  { nazwa: "Wrocław", slug: "wroclaw", opis: "Oddział firmy" },
  { nazwa: "Zakopane", slug: "zakopane", opis: "Oddział firmy" },
  { nazwa: "Cała Polska", slug: "cala-polska", opis: "Zlecenia w innych miastach" },
];

// usluga: slug podstrony, do której prowadzi link pod odpowiedzią.
// szkic: odpowiedź niepotwierdzona, więc nie ma jej na stronie ani w danych strukturalnych.
export type Pytanie = { pytanie: string; odpowiedz: string; usluga?: string; szkic?: boolean };

const DO_POTWIERDZENIA = "Odpowiedź uzupełnimy po potwierdzeniu z firmą.";

export const grupyPytan: { nazwa: string; pytania: Pytanie[] }[] = [
  {
    nazwa: "Cena i ubezpieczenie",
    pytania: [
      {
        pytanie: "Ile kosztuje sprzątanie po zgonie?",
        odpowiedz:
          "To zależy, ile czasu minęło od śmierci, jak duże jest mieszkanie i w jakim jest stanie. Zadzwoń albo zostaw numer w formularzu. Wycenę podamy po krótkiej rozmowie.",
        usluga: "sprzatanie-po-zgonie",
      },
      {
        pytanie: "Co przygotować do wyceny?",
        odpowiedz:
          "Powiedz, co się stało, w jakiej miejscowości i jak duże jest pomieszczenie. Możesz zadzwonić albo opisać to w formularzu.",
      },
      {
        pytanie: "Czy robicie sprzątanie z ubezpieczenia?",
        odpowiedz:
          "Tak, sprzątamy szkody zgłoszone z ubezpieczenia po zgonie, zalaniu i pożarze. Najpierw zrób zdjęcia i zapytaj ubezpieczyciela, czy można już sprzątać. Potem zadzwoń, a ustalimy zakres prac.",
        usluga: "sprzatanie-z-ubezpieczenia",
      },
      { pytanie: "Jaki dokument dostanę po zleceniu?", odpowiedz: DO_POTWIERDZENIA, szkic: true },
    ],
  },
  {
    nazwa: "Telefon i dojazd",
    pytania: [
      {
        pytanie: "W jakich godzinach mogę dzwonić?",
        odpowiedz:
          "Telefon 508 924 141 odbieramy codziennie od 8 do 20, także w weekendy. Do biura dzwoń pod 32 230 92 34 albo 505 847 831. Poza tymi godzinami zostaw numer w formularzu, a oddzwonimy.",
      },
      {
        pytanie: "Do jakich miast przyjeżdżacie?",
        odpowiedz:
          "Przyjmujemy zlecenia z całej Polski, także z małych miejscowości. Podaj przez telefon, gdzie mamy przyjechać, a ustalimy termin.",
        usluga: "cala-polska",
      },
      {
        pytanie: "Czy mogę przyjść do biura?",
        odpowiedz:
          "Nie, w biurach nie przyjmujemy klientów. Wszystko ustalisz przez telefon, e-mail albo formularz, a my przyjedziemy do Ciebie.",
      },
      { pytanie: "Jak szybko przyjedziecie?", odpowiedz: DO_POTWIERDZENIA, szkic: true },
      { pytanie: "Czy przyjeżdżacie nieoznakowanym autem?", odpowiedz: DO_POTWIERDZENIA, szkic: true },
    ],
  },
  {
    nazwa: "Po zgonie, zalaniu i pożarze",
    pytania: [
      {
        pytanie: "Co obejmuje sprzątanie po zgonie?",
        odpowiedz:
          "Najpierw sprzątamy i dezynfekujemy pomieszczenie, potem usuwamy zapach. Sprzątamy po zmarłych także po samobójstwach. Możemy też opróżnić całe mieszkanie i wywieźć rzeczy.",
        usluga: "sprzatanie-po-zgonie",
      },
      {
        pytanie: "Co obejmuje sprzątanie po zalaniu?",
        odpowiedz:
          "Usuwamy wodę z mieszkania albo piwnicy i sprzątamy. Dezynfekcja po zalaniu jest najważniejsza, gdy wybiła kanalizacja, bo taka woda niesie bakterie. Zniszczone meble możemy wywieźć.",
        usluga: "sprzatanie-po-zalaniu",
      },
      {
        pytanie: "Co obejmuje sprzątanie po pożarze?",
        odpowiedz:
          "Zaczynamy od usuwania sadzy, potem zajmujemy się zapachem spalenizny. Jeśli zapach nie schodzi, ozonujemy pomieszczenie. Spalone meble i inne zniszczone rzeczy możemy wywieźć.",
        usluga: "sprzatanie-po-pozarze",
      },
      { pytanie: "Czy po sprzątaniu zostaje zapach?", odpowiedz: DO_POTWIERDZENIA, szkic: true },
    ],
  },
  {
    nazwa: "Szkodniki, odpady i budynki",
    pytania: [
      {
        pytanie: "Jakie owady i gryzonie zwalczacie?",
        odpowiedz:
          "Pluskwy, karaluchy, prusaki, pchły, rybiki i mrówki, a z gryzoni myszy i szczury. Możemy też sprawdzać, czy szkodniki nie wracają.",
        usluga: "dezynsekcja",
      },
      {
        pytanie: "Czy opróżniacie mieszkania i wywozicie meble?",
        odpowiedz:
          "Tak, opróżniamy mieszkania, piwnice, strychy, garaże i budynki przed remontem. Wywozimy stare meble i inne duże odpady.",
        usluga: "oproznianie-mieszkan-i-pustostanow",
      },
      {
        pytanie: "Czy pracujecie dla wspólnot i zarządców budynków?",
        odpowiedz:
          "Tak. Czyścimy rynny, odśnieżamy dachy, usuwamy graffiti i zabezpieczamy budynki przed gołębiami. Dla wspólnot robimy też deratyzację.",
        usluga: "zabezpieczenie-przed-ptactwem",
      },
      { pytanie: "Czy na dezynsekcję jest gwarancja?", odpowiedz: DO_POTWIERDZENIA, szkic: true },
    ],
  },
];

// Płaska lista do danych strukturalnych (FAQPage).
export const pytania: Pytanie[] = grupyPytan.flatMap((g) => g.pytania);

// Pytania na podstronie kontaktu. Żadne nie powtarza się z grupyPytan: każde pytanie jest na jednej stronie.
export const pytaniaKontakt: Pytanie[] = [
  {
    pytanie: "Na który numer dzwonić w pilnej sprawie?",
    odpowiedz:
      "Na telefon alarmowy 508 924 141. Numery biura są do spraw, które mogą chwilę poczekać.",
  },
  {
    pytanie: "Co się dzieje po wysłaniu formularza?",
    odpowiedz:
      "Zgłoszenie trafia do naszego biura, a my oddzwaniamy na podany numer. Dopytamy o szczegóły i wtedy podamy wycenę.",
  },
  {
    pytanie: "Kiedy oddzwonicie, jeśli napiszę wieczorem?",
    odpowiedz: "Po 20 już nie dzwonimy. Odezwiemy się następnego dnia po 8 rano.",
  },
  {
    pytanie: "Co wybrać, gdy nie wiem, jakiej usługi potrzebuję?",
    odpowiedz:
      "Wybierz w formularzu „Coś innego” i napisz w dwóch zdaniach, co się stało. Resztę ustalimy przez telefon.",
  },
  {
    pytanie: "A jeśli mojej miejscowości nie ma na liście?",
    odpowiedz:
      "Wpisz ją w polu nad listą i wyślij zgłoszenie. Miasta na liście to tylko skrót, żeby było szybciej.",
    usluga: "cala-polska",
  },
  {
    pytanie: "Czy muszę podawać adres e-mail?",
    odpowiedz: "Nie. Wystarczy imię, nazwisko, telefon i miejscowość.",
  },
  {
    pytanie: "Co napisać w e-mailu?",
    odpowiedz:
      "Opisz krótko, co się stało i gdzie, i dodaj numer telefonu. Pisz na biuro@pogotowiesanitarne.pl.",
  },
  {
    pytanie: "Do czego użyjecie moich danych?",
    odpowiedz: "Tylko do kontaktu w sprawie, którą zgłaszasz. Szczegóły są w polityce prywatności.",
  },
];

// Pytania na podstronie „O nas”. Żadne nie powtarza się na innych stronach.
export const pytaniaONas: Pytanie[] = [
  {
    pytanie: "Od kiedy działacie i gdzie macie siedzibę?",
    odpowiedz: "Firma działa od 2009 roku. Siedziba jest w Gliwicach, przy ul. Tarnogórskiej 10.",
  },
  {
    pytanie: "Skąd są opinie na stronie głównej?",
    odpowiedz: "Z naszego profilu na Fixly. Przepisujemy je bez zmian, razem z literówkami.",
  },
  {
    pytanie: "Czy podpisujecie stałe umowy?",
    odpowiedz: "Tak. Na przykład umowa na dezynfekcję w budynkach komunalnych, którą podpisaliśmy w listopadzie 2024 roku, była na rok.",
  },
  {
    pytanie: "Jaki sprzęt macie własny?",
    odpowiedz:
      "Między innymi podnośnik koszowy, wywrotkę i opryskiwacze. Na zlecenia jeździmy własnymi autami.",
  },
  {
    pytanie: "Czy pracujecie na wysokości?",
    odpowiedz:
      "Tak, mamy podnośnik koszowy. Przydaje się, gdy zabezpieczamy okna i elewacje przed gołębiami.",
    usluga: "zabezpieczenie-przed-ptactwem",
  },
  {
    pytanie: "Czy odśnieżacie dachy?",
    odpowiedz:
      "Tak, zimą odśnieżamy dachy budynków. Na stronie głównej, w Realizacjach, zobaczysz lądowisko na dachu przed odśnieżaniem i po nim.",
  },
  {
    pytanie: "Czy pracujecie w szkołach?",
    odpowiedz: "Tak. W liceum usuwaliśmy martwe ptaki, a potem dezynfekowaliśmy i sprzątaliśmy pomieszczenia.",
    usluga: "dezynfekcja",
  },
  {
    pytanie: "Gdzie zobaczę efekty waszej pracy?",
    odpowiedz: "Na stronie głównej, w Realizacjach. Są tam trzy zlecenia ze zdjęciami przed i po.",
  },
  {
    pytanie: "Czy bierzecie udział w przetargach?",
    odpowiedz:
      "Tak, startujemy w przetargach i odpowiadamy na zapytania ofertowe. Zapytanie wyślij na oferty@pogotowiesanitarne.pl.",
  },
  { pytanie: "Jakie macie szkolenia i uprawnienia?", odpowiedz: DO_POTWIERDZENIA, szkic: true },
  { pytanie: "Czy firma ma ubezpieczenie OC?", odpowiedz: DO_POTWIERDZENIA, szkic: true },
  { pytanie: "Kto przyjedzie na zlecenie?", odpowiedz: DO_POTWIERDZENIA, szkic: true },
];

// Pytania na liście artykułów, po jednym do każdej z głównych usług.
export const pytaniaBlog: Pytanie[] = [
  {
    pytanie: "Czy po zgonie trzeba zrywać podłogę?",
    odpowiedz:
      "Nie zawsze. Trzeba, gdy płyny dostały się pod panele lub deski, bo wtedy zapach wraca mimo mycia. Szczelne płytki zwykle można zostawić.",
    usluga: "sprzatanie-po-zgonie",
  },
  {
    pytanie: "Czy pleśń po zalaniu można zamalować?",
    odpowiedz:
      "Nie, wyjdzie spod farby. Najpierw trzeba osuszyć ścianę i usunąć pleśń, a malować dopiero na suchym tynku.",
    usluga: "sprzatanie-po-zalaniu",
  },
  {
    pytanie: "Czy podczas ozonowania można zostać w domu?",
    odpowiedz:
      "Nie. Ozon drażni drogi oddechowe, dlatego na czas zabiegu wychodzą ludzie i zwierzęta. Wraca się dopiero po dokładnym wywietrzeniu.",
    usluga: "sprzatanie-po-pozarze",
  },
  {
    pytanie: "Czy polisa działa, gdy w mieszkaniu nikt nie mieszkał?",
    odpowiedz:
      "To zależy od umowy. Część polis ogranicza ochronę, gdy mieszkanie dłużej stoi puste. Szukaj w OWU zapisu o lokalu niezamieszkanym.",
    usluga: "sprzatanie-z-ubezpieczenia",
  },
];
