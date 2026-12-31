import type { Pytanie } from "./dane";

// Treść podstron miast. Każde miasto ma własny tekst, okolice i pytania.

export type PodstronaMiasta = {
  slug: string;
  nazwa: string;
  wojewodztwo: string;
  tytul: string;
  opis: string;
  h1: string;
  wstep: string;
  okolice: { naglowek: string; miejscowosci: string[]; tekst: string; biuro?: string };
  inne: { naglowek: string; slugi: string[] };
  pytania: { naglowek: string; lista: Pytanie[] };
};

export const gliwice: PodstronaMiasta = {
  slug: "gliwice",
  nazwa: "Gliwice",
  wojewodztwo: "województwo śląskie",
  tytul: "Sprzątanie po zgonie, zalaniu i pożarze w Gliwicach",
  opis:
    "Pogotowie Sanitarne w Gliwicach, Zabrzu, Bytomiu i Rybniku. Sprzątanie i dezynfekcja po zgonie, zalaniu i pożarze, także z ubezpieczenia. Tel. 508 924 141.",
  h1: "Pogotowie Sanitarne w Gliwicach",
  wstep: "Sprzątamy po zgonie, zalaniu i pożarze, także z ubezpieczenia. Siedzibę mamy w Gliwicach, a przyjeżdżamy też do sąsiednich miast.",
  okolice: {
    naglowek: "Z Gliwic jeździmy też do sąsiednich miast",
    miejscowosci: ["Zabrze", "Bytom", "Ruda Śląska", "Tarnowskie Góry", "Pyskowice", "Knurów", "Mikołów", "Rybnik"],
    tekst: "Przyjeżdżamy też do mniejszych miejscowości i wsi w okolicy. Podaj przez telefon, gdzie jesteś.",
    biuro: "Siedziba firmy: ul. Tarnogórska 10, 44-102 Gliwice. Nie przyjmujemy tam klientów.",
  },
  inne: {
    naglowek: "Inne usługi w Gliwicach",
    slugi: ["oproznianie-mieszkan-i-pustostanow", "wywoz-odpadow", "sprzatanie-po-zbieraczach", "dezynsekcja", "deratyzacja", "dezynfekcja", "mycie-okien-nieotwieranych", "specjalistyczne-doczyszczanie"],
  },
  pytania: {
    naglowek: "Pytania z Gliwic i okolic",
    lista: [
      {
        pytanie: "Czy przyjeżdżacie do Łabęd, Sośnicy i Ostropy?",
        odpowiedz:
          "Tak, do wszystkich dzielnic Gliwic, także na obrzeża: do Bojkowa, Brzezinki i Czechowic. Podaj ulicę i powiedz, gdzie można zaparkować.",
      },
      {
        pytanie: "Czy przyjedziecie do Zabrza, Bytomia albo Rybnika?",
        odpowiedz:
          "Tak. Przyjeżdżamy też do Rudy Śląskiej, Tarnowskich Gór, Pyskowic i Knurowa. Podaj adres przez telefon, a ustalimy termin.",
      },
      {
        pytanie: "Bliski zmarł w mieszkaniu komunalnym. Kto zleca sprzątanie?",
        odpowiedz:
          "Najpierw zadzwoń do administracji budynku. Mieszkanie należy do gminy, więc z nią trzeba ustalić, kto zleca sprzątanie i kto za nie płaci. Potem może do nas zadzwonić rodzina albo administrator.",
        usluga: "sprzatanie-po-zgonie",
      },
      {
        pytanie: "Zalało piwnicę w kamienicy. Kto powinien zadzwonić?",
        odpowiedz:
          "Jeśli woda stoi na korytarzu piwnicy, zawiadom zarządcę, bo to część wspólna budynku. Sprzątanie własnej komórki możesz zlecić samodzielnie. Nie wchodź do wody, dopóki prąd w piwnicy nie jest wyłączony.",
        usluga: "sprzatanie-po-zalaniu",
      },
      {
        pytanie: "Czy przy sprzątaniu zabierzecie też stare meble?",
        odpowiedz:
          "Tak, opróżniamy mieszkania i wywozimy meble. Powiedz o tym już przy pierwszej rozmowie i podaj piętro, żebyśmy wiedzieli, jakim autem przyjechać.",
        usluga: "oproznianie-mieszkan-i-pustostanow",
      },
      {
        pytanie: "Mieszkam za granicą, a mieszkanie jest w Gliwicach. Jak to załatwić?",
        odpowiedz:
          "Zostaw numer w formularzu albo napisz na biuro@pogotowiesanitarne.pl. Podaj, co się stało i kto na miejscu ma klucze. Resztę ustalimy zdalnie.",
      },
    ],
  },
};

export const katowice: PodstronaMiasta = {
  slug: "katowice",
  nazwa: "Katowice",
  wojewodztwo: "województwo śląskie",
  tytul: "Sprzątanie po zgonie, zalaniu i pożarze w Katowicach",
  opis:
    "Mieszkania i budynki w Katowicach, Chorzowie i Tychach: sprzątanie po zgonie, zalaniu, pożarze i z ubezpieczenia. Pogotowie Sanitarne, tel. 508 924 141.",
  h1: "Pogotowie Sanitarne w Katowicach",
  wstep: "Sprzątamy katowickie mieszkania i budynki komunalne po zgonie, zalaniu i pożarze, także z ubezpieczenia. Przyjeżdżamy też do sąsiednich miast.",
  okolice: {
    naglowek: "Przyjeżdżamy też do miast wokół Katowic",
    miejscowosci: ["Chorzów", "Sosnowiec", "Tychy", "Mysłowice", "Dąbrowa Górnicza", "Siemianowice Śląskie", "Mikołów", "Jaworzno"],
    tekst: "Nie ma tu Twojej miejscowości? Zadzwoń, przyjmujemy zlecenia z całej okolicy.",
  },
  inne: {
    naglowek: "Inne usługi w Katowicach",
    slugi: ["zabezpieczenie-przed-ptactwem", "deratyzacja", "dezynfekcja", "czyszczenie-rynien", "odsniezanie-dachow", "oproznianie-mieszkan-i-pustostanow", "mycie-okien-nieotwieranych", "usuwanie-graffiti"],
  },
  pytania: {
    naglowek: "Pytania z Katowic i okolic",
    lista: [
      {
        pytanie: "Czy macie biuro w Katowicach?",
        odpowiedz:
          "Nie, do Katowic przyjeżdżamy z Gliwic. Wszystko ustalisz przez telefon 508 924 141, więc nie musisz nigdzie jechać.",
      },
      {
        pytanie: "Przyjedziecie do Sosnowca, Tychów albo Chorzowa?",
        odpowiedz: "Tak. Pracujemy też w Mysłowicach, Dąbrowie Górniczej, Siemianowicach Śląskich i mniejszych miejscowościach w okolicy.",
      },
      {
        pytanie: "W łazience wybiły ścieki. Co zrobić, zanim przyjedziecie?",
        odpowiedz:
          "Nie spuszczaj wody i zawiadom administrację, bo zatkany może być pion w budynku. Nie wchodź w ścieki bez kaloszy i rękawic, a dzieci i zwierzęta trzymaj z daleka. My sprzątamy i dezynfekujemy pomieszczenie.",
        usluga: "sprzatanie-po-zalaniu",
      },
      {
        pytanie: "Gołębie zabrudziły balkon w bloku. Co możecie zrobić?",
        odpowiedz:
          "Usuwamy odchody, dezynfekujemy balkon i zakładamy siatkę albo kolce. Nie zamiataj odchodów na sucho, bo wdychasz wtedy pył.",
        usluga: "zabezpieczenie-przed-ptactwem",
      },
      {
        pytanie: "Czy na siatkę na balkonie potrzebna jest zgoda wspólnoty?",
        odpowiedz:
          "Zapytaj administrację przed montażem. Siatkę mocuje się zwykle do elewacji, a ta należy do części wspólnej. Niektóre budynki mają w regulaminie wybrany kolor lub rodzaj siatki.",
      },
    ],
  },
};

export const wroclaw: PodstronaMiasta = {
  slug: "wroclaw",
  nazwa: "Wrocław",
  wojewodztwo: "województwo dolnośląskie",
  tytul: "Sprzątanie po zgonie, zalaniu i pożarze we Wrocławiu",
  opis:
    "Pogotowie Sanitarne we Wrocławiu, Oleśnicy i Oławie. Sprzątanie mieszkań, domów i lokali po zgonie, zalaniu, pożarze i z ubezpieczenia. Tel. 508 924 141.",
  h1: "Pogotowie Sanitarne we Wrocławiu",
  wstep: "Sprzątamy mieszkania, domy i lokale po zgonie, zalaniu i pożarze, także z ubezpieczenia. Przyjeżdżamy też do miejscowości pod Wrocławiem.",
  okolice: {
    naglowek: "Miejscowości wokół Wrocławia",
    miejscowosci: ["Oleśnica", "Oława", "Trzebnica", "Siechnice", "Długołęka", "Kąty Wrocławskie", "Brzeg Dolny", "Sobótka"],
    tekst: "Przyjmujemy też zlecenia z dalszych części Dolnego Śląska. Zadzwoń i podaj miejscowość.",
    biuro: "Biuro: ul. Św. Mikołaja 8, 50-529 Wrocław. Nie przyjmujemy tam klientów.",
  },
  inne: {
    naglowek: "Inne usługi we Wrocławiu",
    slugi: ["ozonowanie-i-dezodoryzacja", "dezynsekcja", "deratyzacja", "oproznianie-mieszkan-i-pustostanow", "sprzatanie-po-zbieraczach", "usuwanie-graffiti", "mycie-okien-nieotwieranych", "specjalistyczne-doczyszczanie"],
  },
  pytania: {
    naglowek: "Pytania z Wrocławia i okolic",
    lista: [
      {
        pytanie: "Czy przyjeżdżacie do miejscowości pod Wrocławiem?",
        odpowiedz: "Tak, między innymi do Oleśnicy, Oławy, Trzebnicy, Siechnic i Kątów Wrocławskich. Przyjmujemy też zlecenia z mniejszych wsi.",
      },
      {
        pytanie: "Najemca zmarł w moim mieszkaniu. Kiedy mogę zlecić sprzątanie?",
        odpowiedz:
          "Gdy policja lub prokurator pozwoli wejść do środka. Rzeczy najemcy należą teraz do spadkobierców, więc przed opróżnieniem mieszkania skontaktuj się z rodziną. Samą dezynfekcję możemy ustalić wcześniej.",
        usluga: "sprzatanie-po-zgonie",
      },
      {
        pytanie: "Najemca zalał mieszkanie, a ja jestem w innym mieście. Od czego zacząć?",
        odpowiedz:
          "Poproś go o zakręcenie wody i zdjęcia każdego pokoju. Zgłoś szkodę, a potem zadzwoń do nas i podaj numer osoby, która otworzy mieszkanie.",
        usluga: "sprzatanie-po-zalaniu",
      },
      {
        pytanie: "W wynajmowanym mieszkaniu są pluskwy. Co zrobić najpierw?",
        odpowiedz:
          "Nie wynoś materaca ani mebli na klatkę, bo pluskwy mogą przejść do sąsiadów. Zawiadom właściciela i administrację. Potem zadzwoń do nas i powiedz, w których pokojach je widać.",
        usluga: "dezynsekcja",
      },
      {
        pytanie: "Czy usuniecie zapach po poprzednim lokatorze?",
        odpowiedz:
          "Zajmujemy się usuwaniem zapachów, także ozonowaniem. Najpierw trzeba znaleźć źródło, na przykład wykładzinę albo stare meble. Powiedz przez telefon, skąd według Ciebie pochodzi zapach.",
        usluga: "ozonowanie-i-dezodoryzacja",
      },
    ],
  },
};

export const zakopane: PodstronaMiasta = {
  slug: "zakopane",
  nazwa: "Zakopane",
  wojewodztwo: "województwo małopolskie",
  tytul: "Sprzątanie po zgonie, zalaniu i pożarze w Zakopanem",
  opis:
    "Domy, apartamenty i pensjonaty w Zakopanem i na Podhalu: sprzątanie po zgonie, zalaniu, pożarze i z ubezpieczenia. Pogotowie Sanitarne, tel. 508 924 141.",
  h1: "Pogotowie Sanitarne w Zakopanem",
  wstep: "Sprzątamy domy, apartamenty i pensjonaty po zgonie, zalaniu i pożarze, także z ubezpieczenia. Przyjeżdżamy na całe Podhale.",
  okolice: {
    naglowek: "Dojeżdżamy na całe Podhale",
    miejscowosci: ["Kościelisko", "Poronin", "Bukowina Tatrzańska", "Białka Tatrzańska", "Biały Dunajec", "Czarny Dunajec", "Nowy Targ", "Rabka-Zdrój"],
    tekst: "Jeśli do domu prowadzi stroma albo nieodśnieżona droga, powiedz o tym przez telefon.",
    biuro: "Biuro: ul. Orkana 2, 34-500 Zakopane. Nie przyjmujemy tam klientów.",
  },
  inne: {
    naglowek: "Inne usługi w Zakopanem",
    slugi: ["odsniezanie-dachow", "czyszczenie-rynien", "deratyzacja", "dezynsekcja", "ozonowanie-i-dezodoryzacja", "wywoz-odpadow"],
  },
  pytania: {
    naglowek: "Pytania z Zakopanego i Podhala",
    lista: [
      {
        pytanie: "Czy przyjedziecie do Bukowiny, Białki albo Nowego Targu?",
        odpowiedz: "Tak, przyjeżdżamy na całe Podhale, także do małych wsi. Przez telefon podaj miejscowość i powiedz, czy da się podjechać pod dom.",
      },
      {
        pytanie: "Czy muszę być w Zakopanem podczas sprzątania?",
        odpowiedz:
          "Powiedz nam przy pierwszej rozmowie, że jesteś daleko. Ustalimy, kto przekaże klucze i jak uzgodnimy z Tobą zakres prac.",
      },
      {
        pytanie: "Pękła rura w domku, w którym nikogo nie było. Co najpierw?",
        odpowiedz:
          "Poproś kogoś na miejscu o zamknięcie głównego zaworu. Prąd trzeba wyłączyć, ale tylko wtedy, gdy przy rozdzielni jest sucho. Potem zdjęcia, telefon do ubezpieczyciela i do nas.",
        usluga: "sprzatanie-po-zalaniu",
      },
      {
        pytanie: "Czy sprzątacie pensjonaty i apartamenty na wynajem?",
        odpowiedz:
          "Tak, gdy doszło w nich do zgonu, zalania lub pożaru albo pojawiły się pluskwy. Codziennego sprzątania po gościach nie robimy.",
      },
      {
        pytanie: "Czy usuwacie sople i nawisy śniegu z dachu?",
        odpowiedz: "Tak, i odśnieżamy dachy. Zanim przyjedziemy, odgrodź miejsce pod okapem i nie parkuj tam auta.",
        usluga: "odsniezanie-dachow",
      },
    ],
  },
};

export const podstronyMiast = [gliwice, katowice, wroclaw, zakopane];
