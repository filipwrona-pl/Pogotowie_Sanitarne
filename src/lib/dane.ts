import type { StaticImageData } from "next/image";
import naklejki from "@/zdjecia/naklejki-karmnik.jpg";
import zamglawiacz from "@/zdjecia/dezynfekcja-zamglawiaczem.jpg";
import sprzet from "@/zdjecia/sprzet-na-zleceniu.jpg";
import gabaryty from "@/zdjecia/wywoz-gabarytow.jpg";
import elewacja from "@/zdjecia/mycie-elewacji-wiezowca.jpg";
import piwnicaPrzed from "@/zdjecia/zalana-piwnica-przed.jpg";
import piwnicaPo from "@/zdjecia/zalana-piwnica-po.jpg";
import pokojPrzed from "@/zdjecia/zalany-pokoj-przed.jpg";
import pokojPo from "@/zdjecia/zalany-pokoj-po.jpg";
import meblePrzed from "@/zdjecia/ogrodzenie-meble-przed.jpg";
import meblePo from "@/zdjecia/ogrodzenie-meble-po.jpg";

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
  naTelefonie?: { zdjecie: StaticImageData; alt: string };
  uslugi: Usluga[];
};

export const grupyUslug: Grupa[] = [
  {
    nazwa: "Sprzątanie specjalistyczne",
    slug: "sprzatanie-specjalistyczne",
    krotko: "Mieszkania, domy i piwnice",
    zdjecie: zamglawiacz,
    alt: "Pracownik w kombinezonie i masce trzyma zamgławiacz do dezynfekcji",
    // Na telefonie zamgławiacz jest już tłem pierwszego ekranu.
    naTelefonie: { zdjecie: sprzet, alt: "Sprzęt do sprzątania i dezynfekcji" },
    uslugi: [
      { nazwa: "Sprzątanie po zgonach", slug: "sprzatanie-po-zgonie", opis: "Sprzątanie, dezynfekcja i usunięcie zapachu" },
      { nazwa: "Sprzątanie po zalaniach", slug: "sprzatanie-po-zalaniu", opis: "Usunięcie wody, sprzątanie i dezynfekcja" },
      { nazwa: "Sprzątanie po pożarach", slug: "sprzatanie-po-pozarze", opis: "Sadza i zapach spalenizny" },
      { nazwa: "Sprzątanie mieszkań po zbieraczach", slug: "sprzatanie-po-zbieraczach", opis: "Mieszkania zagracone i zaniedbane" },
      { nazwa: "Specjalistyczne doczyszczanie", slug: "specjalistyczne-doczyszczanie", opis: "Mocno zabrudzone powierzchnie" },
    ],
  },
  {
    nazwa: "Dezynfekcja, dezynsekcja, deratyzacja",
    slug: "uslugi-ddd",
    krotkaNazwa: "Usługi DDD",
    krotko: "Owady, gryzonie, zapachy",
    zdjecie: naklejki,
    alt: "Naklejki Pogotowia Sanitarnego z napisem „Nie dotykać, karmnik deratyzacyjny”",
    uslugi: [
      { nazwa: "Dezynfekcja mieszkań i budynków", slug: "dezynfekcja", opis: "Mieszkania i całe budynki" },
      { nazwa: "Dezynsekcja i zwalczanie owadów", slug: "dezynsekcja", opis: "Pluskwy, karaluchy, prusaki, pchły i mrówki" },
      { nazwa: "Deratyzacja i zwalczanie gryzoni", slug: "deratyzacja", opis: "Myszy i szczury w domu i w firmie" },
      { nazwa: "Ozonowanie i likwidacja zapachów", slug: "ozonowanie-i-dezodoryzacja", opis: "Uporczywe zapachy w pomieszczeniach" },
    ],
  },
  {
    nazwa: "Odpady i opróżnianie",
    krotko: "Wynosimy i wywozimy",
    zdjecie: gabaryty,
    alt: "Dwie osoby ładują skrzynię z meblami do busa",
    uslugi: [
      { nazwa: "Wywóz odpadów wielkogabarytowych", slug: "wywoz-odpadow", opis: "Stare meble i odpady wielkogabarytowe" },
      { nazwa: "Opróżnianie mieszkań i nieruchomości", slug: "oproznianie-mieszkan-i-pustostanow", opis: "Mieszkania, piwnice, strychy i garaże" },
    ],
  },
  {
    nazwa: "Budynki i wspólnoty",
    slug: "budynki-i-wspolnoty",
    krotko: "Dla zarządców i właścicieli",
    zdjecie: elewacja,
    alt: "Pracownicy na linach przy elewacji wieżowca",
    uslugi: [
      { nazwa: "Zabezpieczanie budynków przed gołębiami", slug: "zabezpieczenie-przed-ptactwem", opis: "Czyszczenie, siatki i kolce" },
      { nazwa: "Czyszczenie i udrażnianie rynien", slug: "czyszczenie-rynien", opis: "Czyszczenie i udrażnianie" },
      { nazwa: "Specjalistyczne mycie okien nieotwieranych", slug: "mycie-okien-nieotwieranych", opis: "Okna, których nie da się otworzyć" },
      { nazwa: "Odśnieżanie dachów", slug: "odsniezanie-dachow", opis: "Śnieg, sople i nawisy" },
      { nazwa: "Usuwanie graffiti z elewacji budynków", slug: "usuwanie-graffiti", opis: "Z elewacji budynków" },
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
    tytul: "Zalany pokój",
    krotko: "Zalany pokój",
    usluga: "sprzatanie-po-zalaniu",
    opis: "Zebraliśmy brudną wodę i umyliśmy płytki w całym pokoju.",
    przed: pokojPrzed,
    po: pokojPo,
    altPrzed: "Pokój po zalaniu, brudna woda i osad na płytkach",
    altPo: "Ten sam pokój z czystą podłogą z płytek",
  },
  {
    tytul: "Wywóz gabarytów",
    krotko: "Wywóz gabarytów",
    usluga: "wywoz-odpadow",
    opis: "Wywieźliśmy płyty meblowe, drzwi i siedziska zalegające między blokami.",
    przed: meblePrzed,
    po: meblePo,
    altPrzed: "Ogrodzone miejsce na odpady pełne płyt meblowych, drzwi i czerwonych siedzisk",
    altPo: "To samo ogrodzone miejsce po wywozie, pusta kostka brukowa",
  },
  {
    tytul: "Zalana piwnica",
    krotko: "Zalana piwnica",
    usluga: "sprzatanie-po-zalaniu",
    opis: "Wynieśliśmy lodówkę, kartony i mokre rzeczy, a z podłogi zebraliśmy wodę.",
    przed: piwnicaPrzed,
    po: piwnicaPo,
    altPrzed: "Zalana piwnica z lodówką, kartonami i workami na mokrej podłodze",
    altPo: "Ta sama piwnica pusta, bez stojącej wody",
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

// Bez pytań o godziny, miasta i biuro: te informacje są już w innych sekcjach strony głównej.
export const grupyPytan: { nazwa: string; pytania: Pytanie[] }[] = [
  {
    nazwa: "Cena",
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
          "Powiedz, co się stało, w jakiej miejscowości i jak duże jest pomieszczenie. Pomogą też zdjęcia.",
      },
      { pytanie: "Jaki dokument dostanę po zleceniu?", odpowiedz: DO_POTWIERDZENIA, szkic: true },
    ],
  },
  {
    nazwa: "Telefon i dojazd",
    pytania: [
      { pytanie: "Jak szybko przyjedziecie?", odpowiedz: DO_POTWIERDZENIA, szkic: true },
      { pytanie: "Czy przyjeżdżacie nieoznakowanym autem?", odpowiedz: DO_POTWIERDZENIA, szkic: true },
    ],
  },
  {
    nazwa: "Zakres sprzątania",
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
          "Pluskwy, karaluchy, prusaki, pchły, rybiki i mrówki, a z gryzoni myszy i szczury. Przyjeżdżamy do mieszkań, domów, hoteli i magazynów. Możemy też sprawdzać, czy szkodniki nie wracają.",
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
      "Oddzwaniamy na podany numer, a jeśli napiszesz po 20, to następnego dnia po 8. Dopytamy o szczegóły i podamy wycenę.",
  },
  {
    pytanie: "Co wybrać, gdy nie wiem, jakiej usługi potrzebuję?",
    odpowiedz:
      "Wybierz w formularzu „Coś innego” i napisz w dwóch zdaniach, co się stało. Resztę ustalimy przez telefon.",
  },
  {
    pytanie: "A jeśli mojej miejscowości nie ma na liście?",
    odpowiedz:
      "Wpisz ją w polu nad listą. Przyjmujemy zlecenia z całej Polski.",
    usluga: "cala-polska",
  },
  {
    pytanie: "Do czego użyjecie moich danych?",
    odpowiedz: "Tylko do kontaktu w sprawie, którą zgłaszasz. Szczegóły są w polityce prywatności.",
  },
];

// Pytania na podstronie „O nas”. Żadne nie powtarza się na innych stronach.
export const pytaniaONas: Pytanie[] = [
  {
    pytanie: "Czy pracujecie dyskretnie?",
    odpowiedz: "Tak, przy każdym zleceniu. Pytamy tylko o to, co jest potrzebne do pracy.",
  },
  {
    pytanie: "Czy podpisujecie stałe umowy?",
    odpowiedz: "Tak. Na przykład umowa na dezynfekcję w budynkach komunalnych, którą podpisaliśmy w listopadzie 2024 roku, była na rok.",
  },
  {
    pytanie: "Czy pracujecie na wysokości?",
    odpowiedz:
      "Tak, mamy podnośnik koszowy. Przydaje się, gdy zabezpieczamy okna i elewacje przed gołębiami.",
    usluga: "zabezpieczenie-przed-ptactwem",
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
];
