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
    nazwa: "Sprzątanie po pożarach",
    slug: "sprzatanie-po-pozarze",
    opis: "Sprzątamy sadzę i usuwamy zapach spalenizny. Zniszczone rzeczy możemy wywieźć.",
    lokalnie: "Usuwamy sadzę i zapach [po pożarach](/sprzatanie-po-pozarze) w [Gliwicach](/gliwice), [Katowicach](/katowice), [Wrocławiu](/wroclaw), [Zakopanem](/zakopane) i okolicach. Sprzątamy też [po zalaniu](/sprzatanie-po-zalaniu) i [po zgonie](/sprzatanie-po-zgonie).",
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
        { typ: "tekst", tekst: "**Zapytaj kierującego akcją, czy budynek jest bezpieczny.** Jeśli po powrocie widzisz dym lub czujesz żar, wyjdź i zadzwoń pod 112." },
        { typ: "tekst", tekst: "**Duszność, silny ból głowy, wymioty albo omdlenie mogą oznaczać zatrucie dymem.** Wyjdź na świeże powietrze i zadzwoń pod [112](tel:112), także wtedy, gdy objawy pojawiły się dopiero po kilku godzinach." },
        { typ: "tekst", tekst: "Prądu i gazu nie włączaj, dopóki instalacji nie sprawdzi elektryk i gazownik. Załóż pełne buty, rękawice, okulary ochronne i maskę FFP2 lub FFP3. Dzieci i zwierzęta zostaw gdzie indziej." },
      ],
    },
    {
      id: "zdjecia-i-zaswiadczenie",
      tytul: "Zdjęcia i zaświadczenie ze straży",
      bloki: [
        { typ: "tekst", tekst: "Sfotografuj każdy pokój, zanim cokolwiek przestawisz, i zgłoś szkodę. Jeśli ubezpieczyciel chce zaświadczenia o zdarzeniu, wyda je komenda powiatowa lub miejska Państwowej Straży Pożarnej." },
      ],
    },
    {
      id: "sadza",
      tytul: "Dlaczego sadzy nie zmywa się wodą",
      bloki: [
        { typ: "tekst", tekst: "Sadza po spalonych meblach i plastiku jest tłusta. Mokra szmatka wciska ją w farbę i tynk, a zwykły odkurzacz wydmuchuje pył z powrotem do pokoju." },
        { typ: "tekst", tekst: "**Samodzielnie czyść tylko niewielki osad,** w masce, rękawicach i okularach." },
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
          { tytul: "Wyrzuć", tekst: "Jedzenie, leki i kosmetyki, które miały kontakt z dymem, wysoką temperaturą lub wodą z gaszenia. Także zawartość lodówki." },
          { tytul: "Spróbuj uratować", tekst: "Szkło, metal i ceramikę zwykle da się domyć, a ubrania wyprać. Materace i kanapy długo trzymają zapach i często nie warto ich ratować." },
          { tytul: "Nie włączaj na próbę", tekst: "Telewizora, komputera ani sprzętów kuchennych. Sadza i wilgoć w środku mogą zrobić zwarcie." },
        ] },
      ],
    },
    {
      id: "woda-po-gaszeniu",
      tytul: "Woda po gaszeniu",
      bloki: [
        { typ: "tekst", tekst: "Po akcji straży podłoga i ściany bywają mokre, także piętro niżej. Pleśń może zacząć rosnąć już po 1 lub 2 dniach. Sprawdź, [kiedy samo wietrzenie nie wystarczy](/blog/zalane-mieszkanie-wietrzyc-czy-osuszac)." },
      ],
    },
    {
      id: "zapach",
      tytul: "Jak pozbyć się zapachu spalenizny",
      bloki: [
        { typ: "tekst", tekst: "Najpierw usuwa się spalone rzeczy i sadzę, także zza szafek i z kratek wentylacyjnych. Potem pierze się tkaniny i myje pokój. [Ozonowanie](/ozonowanie-i-dezodoryzacja) robi się na końcu." },
      ],
    },
    {
      id: "kiedy-po-firme",
      tytul: "Kiedy wezwać firmę do sprzątania po pożarze",
      bloki: [
        { typ: "tekst", tekst: "Zadzwoń, gdy sadza jest w kilku pokojach, spaliły się meble lub plastik albo zapach wraca po umyciu ścian. Przy [sprzątaniu po pożarze](/sprzatanie-po-pozarze) usuwamy sadzę i zapach, a zniszczone rzeczy wywozimy." },
      ],
    },
  ],
  tytulPytan: "Pytania o mieszkanie po pożarze",
  pytania: [
    { pytanie: "Czy można spać w mieszkaniu po małym pożarze?", odpowiedz: "Lepiej nie, dopóki czuć dym i widać sadzę. Pył podrażnia drogi oddechowe, szczególnie u dzieci i przy astmie." },
    { pytanie: "Paliło się u sąsiada, a u mnie jest sadza. Co robić?", odpowiedz: "Zrób zdjęcia i zgłoś szkodę ze swojej polisy albo z OC sąsiada, jeśli to on odpowiada za pożar. Sadzę zbieraj na sucho, tak samo jak w mieszkaniu, w którym się paliło." },
    { pytanie: "Czy sadza jest szkodliwa?", odpowiedz: "Tak. Pył dostaje się do płuc i podrażnia skórę oraz oczy, a po spalonym plastiku zawiera też toksyczne związki." },
    { pytanie: "Jak usunąć proszek z gaśnicy?", odpowiedz: "Zbierz go na sucho, odkurzaczem z filtrem HEPA. Nie zalewaj go wodą, bo zrobi się z niego trudna do usunięcia maź. Zrób to szybko, bo proszek niszczy metal i elektronikę." },
    { pytanie: "Kiedy można malować ściany po pożarze?", odpowiedz: "Gdy są umyte z sadzy, suche i nie pachną dymem. Najpierw nakłada się farbę izolującą plamy, a dopiero na nią zwykłą." },
  ],
};
