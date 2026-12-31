import dezynfekcja from "@/zdjecia/dezynfekcja-zamglawiaczem.jpg";
import type { Artykul } from "./typy";

export const mieszkaniePoPozarze: Artykul = {
  slug: "mieszkanie-po-pozarze-od-czego-zaczac",
  tytul: "Mieszkanie po pożarze: od czego zacząć i czego nie myć wodą",
  tytulGoogle: "Mieszkanie po pożarze: od czego zacząć sprzątanie",
  opisGoogle:
    "Kiedy można wejść, co wyrzucić i dlaczego sadzy nie zmywa się wodą. Pogotowie Sanitarne usuwa sadzę i zapach po pożarze, tel. 508 924 141.",
  wstep:
    "Sadza i dym docierają też do pokojów, w których nic się nie paliło. Sadzę zbiera się na sucho, bo woda wciera ją w ściany.",
  skrot:
    "Wejdź dopiero, gdy pozwolą na to strażacy, i nie włączaj prądu przed sprawdzeniem instalacji. Zrób zdjęcia i zgłoś szkodę. Sadzę zbieraj na sucho, nie zmywaj jej wodą.",
  temat: "Po pożarze",
  usluga: {
    nazwa: "Sprzątanie po pożarze",
    slug: "sprzatanie-po-pozarze",
    opis: "Sprzątamy sadzę i usuwamy zapach spalenizny. Zniszczone rzeczy możemy wywieźć.",
    lokalnie: "Usuwamy sadzę i zapach [po pożarach](/sprzatanie-po-pozarze) w [Gliwicach](/gliwice), [Katowicach](/katowice), [Wrocławiu](/wroclaw), [Zakopanem](/zakopane) i okolicach. Sprzątamy też [po zalaniu](/sprzatanie-po-zalaniu) i [po zgonie](/sprzatanie-po-zgonie) oraz przy [szkodach z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
  },
  sytuacja: "Był pożar",
  podTelefonem: "Sprzątanie sadzy i usuwanie zapachu.",
  nastepny: "zalane-mieszkanie-wietrzyc-czy-osuszac",
  data: "2026-12-23",
  zdjecie: dezynfekcja,
  alt: "Osoba w białym kombinezonie, masce i goglach trzyma zamgławiacz",
  kadr: "45% 24%",
  uklad: "sadza",
  rozdzialy: [
    {
      id: "kiedy-wejsc",
      tytul: "Kiedy można wejść do środka",
      bloki: [
        { typ: "tekst", tekst: "**Zapytaj kierującego akcją, czy budynek jest bezpieczny.** Ogień osłabia stropy i schody, a tlące się miejsca potrafią zapalić się ponownie. Jeśli po powrocie widzisz dym lub czujesz żar, wyjdź i zadzwoń pod 112." },
        { typ: "tekst", tekst: "**Duszność, silny ból głowy, wymioty albo omdlenie mogą oznaczać zatrucie dymem.** Wyjdź na świeże powietrze i zadzwoń pod [112](tel:112), także wtedy, gdy objawy pojawiły się dopiero po kilku godzinach." },
        { typ: "tekst", tekst: "Prądu i gazu nie włączaj samodzielnie. Instalację elektryczną sprawdza elektryk, a gazową gazownik, także wtedy, gdy paliło się w innym pokoju. Do środka załóż pełne buty, rękawice, okulary ochronne i maskę z filtrem FFP2 lub FFP3. Dzieci i zwierzęta niech zostaną gdzie indziej." },
      ],
    },
    {
      id: "zdjecia-i-zaswiadczenie",
      tytul: "Zdjęcia i zaświadczenie ze straży",
      bloki: [
        { typ: "tekst", tekst: "Sfotografuj każdy pokój, zanim cokolwiek przestawisz, i zgłoś szkodę ubezpieczycielowi. Zapytaj go, czy potrzebuje zaświadczenia o zdarzeniu. Wydaje je komenda powiatowa lub miejska Państwowej Straży Pożarnej, na wniosek i zwykle za niewielką opłatą." },
        { typ: "tekst", tekst: "Sprawdź też, [co przygotować dla ubezpieczyciela](/blog/ubezpieczenie-mieszkania-co-zrobic-przed-sprzataniem)." },
      ],
    },
    {
      id: "sadza",
      tytul: "Dlaczego sadzy nie zmywa się wodą",
      bloki: [
        { typ: "tekst", tekst: "Sadza po spalonych meblach i plastiku jest tłusta. Mokra szmatka rozmazuje ją i wciska w farbę, tynk i fugi, a plama może zostać na stałe. Zwykły odkurzacz wydmuchuje drobny pył z powrotem do pokoju." },
        { typ: "tekst", tekst: "**Samodzielnie czyść tylko niewielki osad.** Gdy sadza jest w kilku pokojach albo spalił się plastik lub meble, zadzwoń po firmę. Przed pracą załóż maskę FFP2 lub FFP3, rękawice i okulary." },
        { typ: "karty", karty: [
          { tytul: "Odkurz", tekst: "Zbierz luźną sadzę odkurzaczem z filtrem HEPA, bez pocierania." },
          { tytul: "Przetrzyj na sucho", tekst: "Przetrzyj ściany suchą gąbką do sadzy, od góry do dołu." },
          { tytul: "Umyj", tekst: "Dopiero teraz umyj powierzchnie środkiem, który rozpuszcza tłuszcz." },
        ] },
        { typ: "tekst", tekst: "Nie zamalowuj osmolonej ściany. Plamy i zapach przechodzą przez zwykłą farbę." },
      ],
    },
    {
      id: "co-wyrzucic",
      tytul: "Co wyrzucić, a co da się uratować",
      bloki: [
        { typ: "tekst", tekst: "**Zanim coś wyniesiesz, zapytaj ubezpieczyciela, czy nie chce tego obejrzeć.** Każdą rzecz wcześniej sfotografuj." },
        { typ: "karty", karty: [
          { tytul: "Wyrzuć", tekst: "Jedzenie, napoje, leki i kosmetyki, które miały kontakt z dymem, wysoką temperaturą lub wodą z gaszenia. Także zawartość lodówki. Wyjątkiem bywają nieuszkodzone puszki, po dokładnym umyciu." },
          { tytul: "Spróbuj uratować", tekst: "Szkło, metal i ceramikę zwykle da się domyć. Ubrania wytrzep z sadzy na zewnątrz, w masce, a potem upierz. Materace i kanapy trzymają zapach najdłużej i często nie warto ich ratować." },
          { tytul: "Nie włączaj na próbę", tekst: "Telewizora, komputera ani sprzętów kuchennych. Sadza i wilgoć w środku mogą zrobić zwarcie, nawet jeśli obudowa jest czysta." },
        ] },
      ],
    },
    {
      id: "woda-po-gaszeniu",
      tytul: "Woda po gaszeniu",
      bloki: [
        { typ: "tekst", tekst: "Po akcji straży podłoga i ściany bywają mokre, także piętro niżej. Pleśń może zacząć rosnąć już po 1 lub 2 dniach, więc zacznij wietrzyć, gdy tylko wolno Ci wejść i masz zrobione zdjęcia. Sprawdź, [kiedy samo wietrzenie nie wystarczy](/blog/zalane-mieszkanie-wietrzyc-czy-osuszac)." },
      ],
    },
    {
      id: "zapach",
      tytul: "Jak pozbyć się zapachu spalenizny",
      bloki: [
        { typ: "tekst", tekst: "Najpierw usuwa się spalone rzeczy i sadzę, także zza szafek, z kratek wentylacyjnych i z wnętrza szuflad. Potem pierze się tkaniny i myje pokój. [Ozonowanie](/ozonowanie-i-dezodoryzacja) robi się na końcu, bo nie usunie zapachu, dopóki sadza zostaje na miejscu." },
      ],
    },
    {
      id: "kiedy-po-firme",
      tytul: "Kiedy wezwać firmę do sprzątania po pożarze",
      bloki: [
        { typ: "tekst", tekst: "Mały osad w kuchni po przypalonym garnku usuniesz samodzielnie. Zadzwoń, gdy sadza jest w kilku pokojach, spaliły się meble lub plastik albo zapach wraca po umyciu ścian. Przy [sprzątaniu po pożarze](/sprzatanie-po-pozarze) usuwamy sadzę i zapach, a zniszczone rzeczy możemy wywieźć." },
      ],
    },
  ],
  tytulPytan: "Pytania o mieszkanie po pożarze",
  pytania: [
    { pytanie: "Czy można spać w mieszkaniu po małym pożarze?", odpowiedz: "Lepiej nie, dopóki czuć dym i widać sadzę. Drobny pył unosi się przy każdym ruchu i podrażnia drogi oddechowe. Szczególnie uważaj przy dzieciach, astmie i chorobach serca." },
    { pytanie: "Czy samo wietrzenie usunie zapach spalenizny?", odpowiedz: "Zwykle nie. Zapach siedzi w sadzy, tapecie, zasłonach i meblach, więc wraca po zamknięciu okien." },
    { pytanie: "Paliło się u sąsiada, a u mnie jest sadza. Co robić?", odpowiedz: "Zrób zdjęcia i zgłoś szkodę ze swojej polisy albo z OC sąsiada, jeśli to on odpowiada za pożar. Sadzę zbieraj na sucho, tak samo jak w mieszkaniu, w którym się paliło." },
    { pytanie: "Czy sadza jest szkodliwa?", odpowiedz: "Tak. Drobny pył dostaje się do płuc i podrażnia skórę oraz oczy, a po spalonym plastiku zawiera też toksyczne związki. Do sprzątania załóż maskę FFP2 lub FFP3, rękawice i okulary." },
    { pytanie: "Jak usunąć proszek z gaśnicy?", odpowiedz: "Zbierz go na sucho, odkurzaczem z filtrem HEPA. Nie zalewaj go wodą, bo zrobi się z niego trudna do usunięcia maź. Zrób to szybko, bo proszek niszczy metal i elektronikę." },
    { pytanie: "Kiedy można malować ściany po pożarze?", odpowiedz: "Gdy są umyte z sadzy, suche i nie pachną dymem. Najpierw nakłada się farbę izolującą plamy, a dopiero na nią zwykłą." },
    { pytanie: "Spaliły się dokumenty. Jak je odtworzyć?", odpowiedz: "Utratę dowodu zgłoś w dowolnym urzędzie gminy i od razu złóż wniosek o nowy. Odpisy aktów urodzenia, małżeństwa i zgonu wyda każdy urząd stanu cywilnego, a umowę kredytu bank." },
  ],
};
