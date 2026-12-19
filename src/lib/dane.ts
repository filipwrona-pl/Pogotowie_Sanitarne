import type { StaticImageData } from "next/image";
import karmnik from "@/zdjecia/karmnik-deratyzacja.jpg";
import korytarzPoZalaniu from "@/zdjecia/korytarz-po-zalaniu.jpg";
import workiDoWywozu from "@/zdjecia/worki-do-wywozu.jpg";
import siatkaNaBalkonie from "@/zdjecia/siatka-na-balkonie.jpg";
import pustostanPrzed from "@/zdjecia/pustostan-przed.jpg";
import pustostanPo from "@/zdjecia/pustostan-po.jpg";
import ladowiskoPrzed from "@/zdjecia/odsniezanie-ladowiska-przed.jpg";
import ladowiskoPo from "@/zdjecia/odsniezanie-ladowiska-po.jpg";
import parapetPrzed from "@/zdjecia/parapet-odchody-przed.jpg";
import parapetPo from "@/zdjecia/parapet-odchody-po.jpg";
import wiataPrzed from "@/zdjecia/wiata-meble-przed.jpg";
import wiataPo from "@/zdjecia/wiata-meble-po.jpg";
import toaletaPrzed from "@/zdjecia/toaleta-przed.jpg";
import toaletaPo from "@/zdjecia/toaleta-po.jpg";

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
  oddzialy: ["Gliwice", "Wrocław", "Zakopane"],
  emailOferty: "oferty@pogotowiesanitarne.pl",
  // Adresy siedziby i oddziałów.
  biura: [
    { nazwa: "Siedziba firmy", ulica: "ul. Tarnogórska 10", miasto: "44-102 Gliwice" },
    { nazwa: "Oddział małopolski", ulica: "ul. Orkana 2", miasto: "34-500 Zakopane" },
    { nazwa: "Oddział dolnośląski", ulica: "ul. Św. Mikołaja 8", miasto: "50-529 Wrocław" },
  ],
};

export type Usluga = { nazwa: string; slug: string; opis: string };
export type Grupa = {
  nazwa: string;
  krotko: string;
  zdjecie: StaticImageData;
  alt: string;
  uslugi: Usluga[];
};

export const grupyUslug: Grupa[] = [
  {
    nazwa: "Sprzątanie specjalistyczne",
    krotko: "Po zgonie, zalaniu i pożarze",
    zdjecie: korytarzPoZalaniu,
    alt: "Korytarz w mieszkaniu po sprzątaniu po zalaniu",
    uslugi: [
      { nazwa: "Sprzątanie po zgonie", slug: "sprzatanie-po-zgonie", opis: "Sprzątanie, dezynfekcja i usunięcie zapachu" },
      { nazwa: "Sprzątanie po zalaniu", slug: "sprzatanie-po-zalaniu", opis: "Usunięcie wody i osuszanie ścian" },
      { nazwa: "Sprzątanie po pożarze", slug: "sprzatanie-po-pozarze", opis: "Sadza i zapach spalenizny" },
      { nazwa: "Sprzątanie z ubezpieczenia", slug: "sprzatanie-z-ubezpieczenia", opis: "Po zgonie, zalaniu i pożarze" },
      { nazwa: "Ozonowanie i dezodoryzacja", slug: "ozonowanie-i-dezodoryzacja", opis: "Uporczywe zapachy w pomieszczeniach" },
    ],
  },
  {
    nazwa: "Dezynfekcja, dezynsekcja, deratyzacja",
    krotko: "Owady, gryzonie, grzyb",
    zdjecie: karmnik,
    alt: "Karmnik deratyzacyjny przy ścianie w piwnicy",
    uslugi: [
      { nazwa: "Dezynfekcja", slug: "dezynfekcja", opis: "Mieszkania, biura i części wspólne" },
      { nazwa: "Dezynsekcja", slug: "dezynsekcja", opis: "Pluskwy, karaluchy, mrówki i inne owady" },
      { nazwa: "Deratyzacja", slug: "deratyzacja", opis: "Myszy i szczury w domu i w firmie" },
      { nazwa: "Usuwanie gniazd os i szerszeni", slug: "usuwanie-gniazd-os-i-szerszeni", opis: "Z budynku, dachu i ogrodu" },
      { nazwa: "Odgrzybianie", slug: "odgrzybianie", opis: "Grzyb i pleśń na ścianach i sufitach" },
    ],
  },
  {
    nazwa: "Odpady i opróżnianie",
    krotko: "Wynosimy i wywozimy",
    zdjecie: workiDoWywozu,
    alt: "Worki z odpadami przygotowane do wywozu przed budynkiem",
    uslugi: [
      { nazwa: "Wywóz odpadów", slug: "wywoz-odpadow", opis: "Gabaryty, gruz i śmieci po sprzątaniu" },
      { nazwa: "Opróżnianie mieszkań i pustostanów", slug: "oproznianie-mieszkan-i-pustostanow", opis: "Mieszkania, piwnice i całe budynki" },
    ],
  },
  {
    nazwa: "Budynki i wspólnoty",
    krotko: "Dla zarządców i właścicieli",
    zdjecie: siatkaNaBalkonie,
    alt: "Siatka chroniąca balkon przed gołębiami",
    uslugi: [
      { nazwa: "Zabezpieczenie przed ptakami", slug: "zabezpieczenie-przed-ptactwem", opis: "Czyszczenie, siatki i kolce" },
      { nazwa: "Czyszczenie rynien", slug: "czyszczenie-rynien", opis: "Liście, mech i błoto" },
      { nazwa: "Sprzątanie klatek schodowych", slug: "sprzatanie-klatek-schodowych", opis: "Stałe sprzątanie dla wspólnot" },
      { nazwa: "Prace na wysokości", slug: "prace-na-wysokosci", opis: "Z podnośnika, na elewacjach i dachach" },
      { nazwa: "Odśnieżanie dachów", slug: "odsniezanie-dachow", opis: "Dachy i trudno dostępne miejsca" },
    ],
  },
];

export const sytuacje = [
  { tytul: "Ktoś zmarł w mieszkaniu", opis: "Sprzątanie, dezynfekcja i usunięcie zapachu.", slug: "sprzatanie-po-zgonie", ikona: "zgon", glowna: true },
  { tytul: "Zalało mieszkanie lub piwnicę", opis: "Usunięcie wody, osuszanie i odgrzybianie.", slug: "sprzatanie-po-zalaniu", ikona: "woda", glowna: true },
  { tytul: "Był pożar", opis: "Sprzątanie sadzy i usunięcie zapachu spalenizny.", slug: "sprzatanie-po-pozarze", ikona: "ogien", glowna: true },
  { tytul: "Owady, gryzonie albo gniazdo os", opis: "Dezynsekcja, deratyzacja i usuwanie gniazd.", slug: "dezynsekcja", ikona: "owad", glowna: false },
  { tytul: "Ptaki brudzą budynek", opis: "Czyszczenie i zabezpieczenie siatką lub kolcami.", slug: "zabezpieczenie-przed-ptactwem", ikona: "ptak", glowna: false },
  { tytul: "Mieszkanie do opróżnienia", opis: "Wynosimy, sprzątamy i wywozimy odpady.", slug: "oproznianie-mieszkan-i-pustostanow", ikona: "pudlo", glowna: false },
] as const;

export const realizacje = [
  {
    tytul: "Opróżnianie pustostanu",
    usluga: "oproznianie-mieszkan-i-pustostanow",
    opis: "Wynieśliśmy śmieci, meble i gruz z całego mieszkania.",
    przed: pustostanPrzed,
    po: pustostanPo,
    altPrzed: "Pokój w pustostanie zasypany śmieciami i połamanymi meblami",
    altPo: "Pokój w tym samym pustostanie po wyniesieniu odpadów",
  },
  {
    tytul: "Wiata pełna starych mebli",
    usluga: "wywoz-odpadow",
    opis: "Wywieźliśmy części kanapy, materac, fotel i worki ze śmieciami.",
    przed: wiataPrzed,
    po: wiataPo,
    altPrzed: "Wiata śmietnikowa zawalona częściami kanapy, materacem i workami",
    altPo: "Ta sama wiata śmietnikowa po wywiezieniu mebli i śmieci",
  },
  {
    tytul: "Odśnieżanie lądowiska",
    usluga: "odsniezanie-dachow",
    opis: "Zebraliśmy śnieg z lądowiska dla śmigłowców na dachu budynku.",
    przed: ladowiskoPrzed,
    po: ladowiskoPo,
    altPrzed: "Lądowisko dla śmigłowców na dachu budynku przykryte śniegiem",
    altPo: "To samo lądowisko po odśnieżeniu, z widocznymi oznaczeniami",
  },
  {
    tytul: "Zaniedbana toaleta",
    usluga: "oproznianie-mieszkan-i-pustostanow",
    opis: "W starym mieszkaniu zebraliśmy śmieci, umyliśmy płytki i muszlę.",
    przed: toaletaPrzed,
    po: toaletaPo,
    altPrzed: "Toaleta w starym mieszkaniu, muszla i płytki pokryte grubą warstwą brudu",
    altPo: "Ta sama toaleta po sprzątaniu, biała muszla i czyste płytki",
  },
  {
    tytul: "Parapet pod gołębiami",
    usluga: "zabezpieczenie-przed-ptactwem",
    opis: "Usunęliśmy odchody, umyliśmy parapet i założyliśmy kolce przeciw gołębiom.",
    przed: parapetPrzed,
    po: parapetPo,
    altPrzed: "Parapet pokryty ptasimi odchodami",
    altPo: "Czysty parapet z kolcami przeciw gołębiom",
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
          "Powiedz, co się stało, w jakiej miejscowości i jak duże jest pomieszczenie. Możesz zadzwonić albo opisać to w formularzu na dole strony.",
      },
      {
        pytanie: "Czy robicie sprzątanie z ubezpieczenia?",
        odpowiedz:
          "Tak, sprzątamy z ubezpieczenia po zgonie, zalaniu i pożarze. Zadzwoń, a ustalimy, czego potrzebuje Twój ubezpieczyciel.",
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
          "Przyjeżdżamy do Gliwic, Katowic, Wrocławia i Zakopanego, a zlecenia przyjmujemy też z innych miast w Polsce. Termin przyjazdu ustalimy przez telefon.",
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
          "Sprzątamy i dezynfekujemy pomieszczenie, a potem usuwamy zapach. Jeśli trzeba, opróżnimy też mieszkanie i wywieziemy rzeczy.",
        usluga: "sprzatanie-po-zgonie",
      },
      {
        pytanie: "Co obejmuje sprzątanie po zalaniu?",
        odpowiedz:
          "Usuwamy wodę z mieszkania albo piwnicy i osuszamy ściany. Jeśli pojawił się grzyb albo pleśń, też je usuniemy.",
        usluga: "sprzatanie-po-zalaniu",
      },
      {
        pytanie: "Co obejmuje sprzątanie po pożarze?",
        odpowiedz:
          "Sprzątamy sadzę i usuwamy zapach spalenizny. Jeśli zapach nie schodzi, ozonujemy pomieszczenie.",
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
          "Pluskwy, karaluchy, mrówki i inne owady, a z gryzoni myszy i szczury. Usuwamy też gniazda os i szerszeni z budynków, dachów i ogrodów.",
        usluga: "dezynsekcja",
      },
      {
        pytanie: "Czy opróżniacie mieszkania i wywozicie meble?",
        odpowiedz:
          "Tak, opróżniamy mieszkania, piwnice i całe budynki. Wynosimy meble i śmieci, a potem wywozimy je razem z gruzem i gabarytami.",
        usluga: "oproznianie-mieszkan-i-pustostanow",
      },
      {
        pytanie: "Czy pracujecie dla wspólnot i zarządców budynków?",
        odpowiedz:
          "Tak. Sprzątamy klatki schodowe, czyścimy rynny, odśnieżamy dachy i zabezpieczamy budynki przed ptakami. Do prac na wysokości mamy podnośnik.",
        usluga: "sprzatanie-klatek-schodowych",
      },
      { pytanie: "Czy na dezynsekcję jest gwarancja?", odpowiedz: DO_POTWIERDZENIA, szkic: true },
    ],
  },
];

// Płaska lista do danych strukturalnych (FAQPage).
export const pytania: Pytanie[] = grupyPytan.flatMap((g) => g.pytania);
