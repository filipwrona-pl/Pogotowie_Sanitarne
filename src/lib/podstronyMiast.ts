import type { Pytanie } from "./dane";

// Treść podstron miast. Każde miasto ma własny tekst, okolice i pytania.

// odTabletu i szerokie: na mniejszych ekranach nazwa nachodziłaby na inną.
export type Punkt = { nazwa: string; szer: number; dl: number; lewo?: true; odTabletu?: true; szerokie?: true };

export type PodstronaMiasta = {
  slug: string;
  nazwa: string;
  wojewodztwo: string;
  tytul: string;
  opis: string;
  h1: string;
  wstep: string;
  mapa: { srodek: [szer: number, dl: number]; punkty: Punkt[] };
  uslugi: { naglowek: string; opisy: [zgon: string, zalanie: string, pozar: string, ubezpieczenie: string] };
  okolice: { naglowek: string; miejscowosci: string[]; tekst: string; biuro?: string };
  inne: { naglowek: string; slugi: string[] };
  pytania: { naglowek: string; lista: Pytanie[] };
};

export const gliwice: PodstronaMiasta = {
  slug: "gliwice",
  nazwa: "Gliwice",
  wojewodztwo: "województwo śląskie",
  tytul: "Sprzątanie po zgonie, zalaniu i pożarze Gliwice i okolice",
  opis:
    "Sprzątanie po zgonie, zalaniu i pożarze w Gliwicach, Zabrzu, Bytomiu i okolicach, także z ubezpieczenia. Siedziba w Gliwicach. Tel. 508 924 141.",
  h1: "Sprzątanie po zgonie, zalaniu i pożarze w Gliwicach",
  wstep: "W Gliwicach mamy siedzibę. Przyjeżdżamy do klientów w mieście i w całej okolicy.",
  mapa: {
    srodek: [50.6, 18.4],
    punkty: [
      { nazwa: "Katowice", szer: 50.264, dl: 19.024 },
      { nazwa: "Częstochowa", szer: 50.811, dl: 19.12 },
      { nazwa: "Opole", szer: 50.675, dl: 17.921 },
      { nazwa: "Wrocław", szer: 51.108, dl: 17.038 },
      { nazwa: "Bielsko-Biała", szer: 49.822, dl: 19.046 },
      { nazwa: "Rybnik", szer: 50.097, dl: 18.542 },
      { nazwa: "Kraków", szer: 50.062, dl: 19.938, odTabletu: true },
      { nazwa: "Łódź", szer: 51.76, dl: 19.46, odTabletu: true },
      { nazwa: "Kalisz", szer: 51.76, dl: 18.09, odTabletu: true },
      { nazwa: "Kielce", szer: 50.866, dl: 20.629, szerokie: true },
      { nazwa: "Zakopane", szer: 49.299, dl: 19.949, szerokie: true },
    ],
  },
  uslugi: {
    naglowek: "W czym pomagamy w Gliwicach",
    opisy: [
      "Sprzątamy i dezynfekujemy pokój albo całe mieszkanie, a potem usuwamy zapach. Rzeczy do wyrzucenia możemy od razu wywieźć.",
      "Usuwamy wodę z mieszkań, piwnic i garaży. Potem sprzątamy i dezynfekujemy, także po ściekach.",
      "Zbieramy sadzę ze ścian, podłóg i mebli i usuwamy zapach spalenizny.",
      "Zrób zdjęcia, zgłoś szkodę i zapytaj, czy można już sprzątać. Potem ustalimy z Tobą zakres prac.",
    ],
  },
  okolice: {
    naglowek: "Z Gliwic jeździmy też do sąsiednich miast",
    miejscowosci: ["Zabrze", "Bytom", "Ruda Śląska", "Tarnowskie Góry", "Pyskowice", "Knurów", "Mikołów", "Rybnik"],
    tekst: "Przyjeżdżamy też do mniejszych miejscowości i wsi w okolicy. Podaj przez telefon, gdzie jesteś.",
    biuro: "Siedziba firmy: ul. Tarnogórska 10, 44-102 Gliwice. Nie przyjmujemy tam klientów.",
  },
  inne: {
    naglowek: "Inne usługi w Gliwicach",
    slugi: ["oproznianie-mieszkan-i-pustostanow", "wywoz-odpadow", "sprzatanie-po-zbieraczach", "dezynsekcja", "deratyzacja", "dezynfekcja"],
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
  tytul: "Sprzątanie po zgonie, zalaniu i pożarze Katowice i okolice",
  opis:
    "Sprzątanie po zgonie, zalaniu i pożarze w Katowicach, Chorzowie, Sosnowcu i Tychach, także z ubezpieczenia. Ocena 4,9. Tel. 508 924 141.",
  h1: "Sprzątanie po zgonie, zalaniu i pożarze w Katowicach",
  wstep: "Pracujemy w katowickich mieszkaniach i budynkach komunalnych. Przyjeżdżamy też do sąsiednich miast.",
  mapa: {
    srodek: [50.6, 18.7],
    punkty: [
      { nazwa: "Gliwice", szer: 50.294, dl: 18.668, lewo: true },
      { nazwa: "Częstochowa", szer: 50.811, dl: 19.12 },
      { nazwa: "Opole", szer: 50.675, dl: 17.921 },
      { nazwa: "Bielsko-Biała", szer: 49.822, dl: 19.046 },
      { nazwa: "Kraków", szer: 50.062, dl: 19.938 },
      { nazwa: "Rybnik", szer: 50.097, dl: 18.542, lewo: true, odTabletu: true },
      { nazwa: "Wrocław", szer: 51.108, dl: 17.038, odTabletu: true },
      { nazwa: "Łódź", szer: 51.76, dl: 19.46, odTabletu: true },
      { nazwa: "Kielce", szer: 50.866, dl: 20.629, szerokie: true },
      { nazwa: "Tarnów", szer: 50.012, dl: 20.986, szerokie: true },
      { nazwa: "Zakopane", szer: 49.299, dl: 19.949, szerokie: true },
    ],
  },
  uslugi: {
    naglowek: "Kiedy dzwonić do nas w Katowicach",
    opisy: [
      "Gdy ktoś zmarł w domu, a służby pozwoliły już wejść. Czyścimy skażone miejsca, dezynfekujemy i usuwamy zapach.",
      "Gdy pękła rura, przeciekł dach albo wybiła kanalizacja. Zbieramy wodę, myjemy i dezynfekujemy.",
      "Gdy straż zakończyła akcję, a w środku została sadza i zapach dymu. Oczyszczamy ściany, podłogi i sprzęty.",
      "Gdy szkoda jest zgłoszona i możesz zacząć porządki. Powiedz nam, co ustaliłeś z ubezpieczycielem.",
    ],
  },
  okolice: {
    naglowek: "Przyjeżdżamy też do miast wokół Katowic",
    miejscowosci: ["Chorzów", "Sosnowiec", "Tychy", "Mysłowice", "Dąbrowa Górnicza", "Siemianowice Śląskie", "Mikołów", "Jaworzno"],
    tekst: "Nie ma tu Twojej miejscowości? Zadzwoń, przyjmujemy zlecenia z całej okolicy.",
  },
  inne: {
    naglowek: "Inne usługi w Katowicach",
    slugi: ["zabezpieczenie-przed-ptactwem", "deratyzacja", "dezynfekcja", "czyszczenie-rynien", "odsniezanie-dachow", "oproznianie-mieszkan-i-pustostanow"],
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
  tytul: "Sprzątanie po zgonie, zalaniu i pożarze Wrocław i okolice",
  opis:
    "Sprzątanie po zgonie, zalaniu i pożarze we Wrocławiu, Oleśnicy, Oławie i Trzebnicy, także z ubezpieczenia. Codziennie 8–20. Tel. 508 924 141.",
  h1: "Sprzątanie po zgonie, zalaniu i pożarze we Wrocławiu",
  wstep: "Przyjeżdżamy do mieszkań, domów i lokali we Wrocławiu oraz w okolicznych miejscowościach.",
  mapa: {
    srodek: [51.1, 16.6],
    punkty: [
      { nazwa: "Legnica", szer: 51.207, dl: 16.155, lewo: true },
      { nazwa: "Wałbrzych", szer: 50.771, dl: 16.284 },
      { nazwa: "Kłodzko", szer: 50.435, dl: 16.654 },
      { nazwa: "Leszno", szer: 51.84, dl: 16.575 },
      { nazwa: "Opole", szer: 50.675, dl: 17.921 },
      { nazwa: "Kalisz", szer: 51.76, dl: 18.09, odTabletu: true },
      { nazwa: "Głogów", szer: 51.663, dl: 16.084, odTabletu: true },
      { nazwa: "Gliwice", szer: 50.294, dl: 18.668, szerokie: true },
    ],
  },
  uslugi: {
    naglowek: "Co robimy we Wrocławiu",
    opisy: [
      "Dezynfekujemy miejsce zdarzenia, usuwamy zabrudzone rzeczy i likwidujemy zapach, żeby rodzina mogła spokojnie wejść do mieszkania.",
      "Sprzątamy po awarii rury, pralki lub kanalizacji. Zaczynamy od zebrania wody, kończymy na dezynfekcji.",
      "Czyścimy z sadzy mieszkanie, w którym się paliło, i sąsiednie, do których dostał się dym.",
      "Sprzątamy szkody zgłoszone przez właściciela, najemcę lub wspólnotę. Zacznij od zdjęć i telefonu do ubezpieczyciela.",
    ],
  },
  okolice: {
    naglowek: "Miejscowości wokół Wrocławia",
    miejscowosci: ["Oleśnica", "Oława", "Trzebnica", "Siechnice", "Długołęka", "Kąty Wrocławskie", "Brzeg Dolny", "Sobótka"],
    tekst: "Przyjmujemy też zlecenia z dalszych części Dolnego Śląska. Zadzwoń i podaj miejscowość.",
    biuro: "Biuro: ul. Św. Mikołaja 8, 50-529 Wrocław. Nie przyjmujemy tam klientów.",
  },
  inne: {
    naglowek: "Inne usługi we Wrocławiu",
    slugi: ["ozonowanie-i-dezodoryzacja", "dezynsekcja", "deratyzacja", "oproznianie-mieszkan-i-pustostanow", "sprzatanie-po-zbieraczach", "usuwanie-graffiti"],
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
  tytul: "Sprzątanie po zalaniu, pożarze i zgonie Zakopane i Podhale",
  opis:
    "Sprzątanie po zalaniu, pożarze i zgonie w Zakopanem, Nowym Targu i na Podhalu, także z ubezpieczenia. Domy i pensjonaty. Tel. 508 924 141.",
  h1: "Sprzątanie po zalaniu, pożarze i zgonie w Zakopanem",
  wstep: "Przyjeżdżamy do domów, apartamentów i pensjonatów w Zakopanem i na całym Podhalu.",
  mapa: {
    srodek: [50.1, 19.55],
    punkty: [
      { nazwa: "Kraków", szer: 50.062, dl: 19.938 },
      { nazwa: "Nowy Sącz", szer: 49.625, dl: 20.697, odTabletu: true },
      { nazwa: "Bielsko-Biała", szer: 49.822, dl: 19.046 },
      { nazwa: "Katowice", szer: 50.264, dl: 19.024 },
      { nazwa: "Nowy Targ", szer: 49.478, dl: 20.032, szerokie: true },
      { nazwa: "Częstochowa", szer: 50.811, dl: 19.12, odTabletu: true },
      { nazwa: "Tarnów", szer: 50.012, dl: 20.986, odTabletu: true },
      { nazwa: "Kielce", szer: 50.866, dl: 20.629, odTabletu: true },
      { nazwa: "Rzeszów", szer: 50.041, dl: 22.0, szerokie: true },
    ],
  },
  uslugi: {
    naglowek: "Sprzątamy domy, apartamenty i pensjonaty",
    opisy: [
      "Dezynfekujemy pokój lub całe mieszkanie i usuwamy zapach. W pensjonacie zaczynamy od pokoju, w którym to się stało.",
      "W pustym domu woda może stać wiele dni. Zbieramy ją, wynosimy zniszczone rzeczy, sprzątamy i dezynfekujemy.",
      "Usuwamy sadzę i zapach dymu, także z drewnianych ścian i sufitów.",
      "Przy drugim domu sprawdź w polisie, co mówi o czasie, gdy nikt w nim nie mieszka. Sprzątanie zacznij po zdjęciach.",
    ],
  },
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
