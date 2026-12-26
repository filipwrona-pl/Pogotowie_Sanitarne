import sprzet from "@/zdjecia/sprzet-na-zleceniu.jpg";
import type { Artykul } from "./typy";

export const ubezpieczenieMieszkania: Artykul = {
  slug: "ubezpieczenie-mieszkania-co-zrobic-przed-sprzataniem",
  tytul: "Szkoda w mieszkaniu i ubezpieczenie: co zrobić, zanim zaczniesz sprzątać",
  tytulGoogle: "Szkoda a ubezpieczenie: co zrobić przed sprzątaniem",
  opisGoogle:
    "Jakie zdjęcia zrobić, kiedy można sprzątać i jakie rachunki zachować. Pogotowie Sanitarne sprząta po zalaniu, pożarze i zgonie, tel. 508 924 141.",
  wstep:
    "Najpierw zdjęcia i telefon do ubezpieczyciela, potem sprzątanie. Bez zdjęć trudniej wykazać szkodę.",
  skrot:
    "Zatrzymaj przyczynę szkody i zrób zdjęcia. Zapytaj ubezpieczyciela, czy możesz już sprzątać, i poproś o odpowiedź na piśmie.",
  temat: "Z ubezpieczenia",
  usluga: {
    nazwa: "Sprzątanie z ubezpieczenia",
    slug: "sprzatanie-z-ubezpieczenia",
    opis: "Sprzątamy po zgonie, zalaniu i pożarze. Zadzwoń jeszcze przed oględzinami i powiedz, czego chce ubezpieczyciel, a ustalimy zakres prac.",
    lokalnie: "Sprzątamy [szkody zgłoszone z ubezpieczenia](/sprzatanie-z-ubezpieczenia): [po zalaniu](/sprzatanie-po-zalaniu), [po pożarze](/sprzatanie-po-pozarze) i [po zgonie](/sprzatanie-po-zgonie). Przyjeżdżamy do [Gliwic](/gliwice), [Katowic](/katowice), [Wrocławia](/wroclaw), [Zakopanego](/zakopane) i okolic.",
  },
  podTelefonem: "Sprzątanie po szkodzie.",
  nastepny: "zalane-mieszkanie-wietrzyc-czy-osuszac",
  data: "2026-12-23",
  zdjecie: sprzet,
  alt: "Sprzęt do sprzątania i dezynfekcji przygotowany na zleceniu w budynku",
  kadr: "50% 50%",
  uklad: "karta-szkody",
  rozdzialy: [
    {
      id: "ogranicz-szkode",
      tytul: "Zatrzymaj szkodę, ale nie sprzątaj wszystkiego",
      bloki: [
        { typ: "tekst", tekst: "Zakręć wodę i wyłącz prąd, jeśli skrzynka jest w suchym miejscu. **Nie wchodź do wody, która sięga gniazdek.** Zrób kilka szybkich zdjęć, a dopiero potem zbierz wodę i zabezpiecz wybite okno. Zgodnie z art. 826 Kodeksu cywilnego musisz ograniczać szkodę. Ubezpieczyciel zwraca też celowe koszty takiego ratunku, do wysokości sumy ubezpieczenia." },
        { typ: "tekst", tekst: "Z myciem ścian, zrywaniem podłogi i wywozem mebli poczekaj, aż zrobisz zdjęcia i porozmawiasz z ubezpieczycielem. [Po pożarze](/blog/mieszkanie-po-pozarze-od-czego-zaczac) wejdź do środka dopiero, gdy pozwoli na to straż pożarna." },
        { typ: "tekst", tekst: "Jeśli ubezpieczyciel nie odpowiada, a szkoda rośnie, usuń wodę i to, co pogarsza sytuację, na przykład mokre panele. Wcześniej wszystko sfotografuj, a rachunki zachowaj." },
      ],
    },
    {
      id: "krok-po-kroku",
      tytul: "Co zrobić i co zachować",
      bloki: [
        {
          typ: "tabela",
          kolumny: ["Kiedy", "Co zrobić", "Co zachować"],
          wiersze: [
            ["Od razu", "Zakręć wodę, wyłącz prąd, zrób szybkie zdjęcia i zbierz wodę", "Zdjęcia i rachunki za pomoc"],
            ["Przed sprzątaniem", "Zrób dokładne zdjęcia i film, spisz zniszczone rzeczy", "Zdjęcia i spis"],
            ["Tego samego lub następnego dnia", "Zgłoś szkodę i zapytaj o sprzątanie", "Numer szkody"],
            ["Po rozmowie", "Wyślij e-mail z ustaleniami", "Kopię wiadomości"],
            ["Po sprzątaniu", "Wyślij rachunki ubezpieczycielowi", "Oryginały"],
          ],
        },
      ],
    },
    {
      id: "zdjecia",
      tytul: "Jakie zdjęcia zrobić",
      bloki: [
        { typ: "karty", karty: [
          { tytul: "Cały pokój", tekst: "Każdy pokój z dwóch rogów." },
          { tytul: "Przyczyna", tekst: "Pęknięty wężyk, rura albo miejsce, w którym zaczął się ogień." },
          { tytul: "Zniszczona rzecz", tekst: "Każda osobno, a przy sprzętach także tabliczka z modelem." },
          { tytul: "Linia wody", tekst: "Ślad na ścianie z przyłożoną miarką." },
          { tytul: "Sąsiedzi", tekst: "Klatka schodowa lub mieszkanie obok, jeśli też ucierpiały." },
        ] },
        { typ: "tekst", tekst: "Nagraj dodatkowo krótki film, przechodząc przez całe mieszkanie. Potem wypisz zniszczone rzeczy, rok zakupu i przybliżoną cenę." },
      ],
    },
    {
      id: "zgloszenie",
      tytul: "O co zapytać przy zgłoszeniu",
      bloki: [
        { typ: "tekst", tekst: "Termin zgłoszenia znajdziesz w ogólnych warunkach ubezpieczenia (OWU). Bywa krótki, więc zadzwoń tego samego lub następnego dnia i zapisz numer szkody." },
        { typ: "lista", punkty: [
          "Czy ktoś przyjedzie na oględziny i kiedy?",
          "Czy mogę sprzątać przed oględzinami?",
          "Czy mogę wyrzucić zniszczone rzeczy, czy mam je zatrzymać?",
          "Czy polisa obejmuje sprzątanie, osuszanie i wywóz?",
          "Jaki dokument od firmy sprzątającej będzie potrzebny?",
        ] },
        { typ: "tekst", tekst: "Po rozmowie wyślij e-mail z tym, co ustaliliście, i poproś o potwierdzenie. Zostanie Ci ślad ustaleń." },
      ],
    },
    {
      id: "co-obejmuje-polisa",
      tytul: "Co może obejmować polisa",
      bloki: [
        { typ: "tekst", tekst: "Zalanie i pożar są w większości polis mieszkaniowych, ale koszt sprzątania, osuszania i wywozu bywa ograniczony osobnym limitem. Szukaj go w OWU pod hasłem „uprzątnięcie pozostałości po szkodzie”." },
        { typ: "tekst", tekst: "Ze sprzątaniem [po śmierci w mieszkaniu](/blog/co-zrobic-po-smierci-bliskiej-osoby-w-mieszkaniu) jest trudniej. Wiele polis go nie wymienia, a niektóre obejmują je dopiero po dokupieniu dodatku. Zapytaj ubezpieczyciela wprost i poproś o wskazanie punktu w OWU." },
      ],
    },
    {
      id: "terminy-i-odmowa",
      tytul: "Ile czeka się na pieniądze i co po odmowie",
      bloki: [
        { typ: "karty", karty: [
          { tytul: "30 dni", tekst: "Tyle czasu na wypłatę ma zwykle ubezpieczyciel, licząc od zgłoszenia. W tym czasie wypłaca przynajmniej część bezsporną." },
          { tytul: "14 dni", tekst: "Tyle ma na resztę, licząc od dnia, w którym przy należytej staranności dało się wyjaśnić sprawę." },
        ] },
        { typ: "tekst", tekst: "Oba terminy wynikają z art. 817 Kodeksu cywilnego." },
        { typ: "tekst", tekst: "Gdy odmówi albo zapłaci za mało, poproś o uzasadnienie i złóż reklamację. Jeśli to nie pomoże, możesz zwrócić się do [Rzecznika Finansowego](https://rf.gov.pl)." },
      ],
    },
    {
      id: "kiedy-sprzatac",
      tytul: "Kiedy zadzwonić po firmę",
      bloki: [
        { typ: "tekst", tekst: "Możesz zadzwonić jeszcze przed oględzinami, nawet gdy nie masz odhaczonej całej [karty szkody](#karta-szkody). Powiedz, że szkoda jest zgłoszona i czego chce ubezpieczyciel, a ustalimy zakres [sprzątania z ubezpieczenia](/sprzatanie-z-ubezpieczenia). Po zalaniu nie zwlekaj, bo pleśń może pojawić się już po 1 lub 2 dniach. Sprawdź, [kiedy samo wietrzenie nie wystarczy](/blog/zalane-mieszkanie-wietrzyc-czy-osuszac)." },
      ],
    },
  ],
  tytulPytan: "Pytania o szkodę i polisę",
  pytania: [
    { pytanie: "Zalał mnie sąsiad. Z czyjej polisy skorzystać?", odpowiedz: "Możesz zgłosić szkodę ze swojej polisy albo z OC sąsiada, jeśli je ma i odpowiada za zalanie. Spiszcie krótkie oświadczenie: data, przyczyna, podpis i numer polisy." },
    { pytanie: "Mam już posprzątane, a nie mam zdjęć. Czy coś dostanę?", odpowiedz: "Nadal możesz zgłosić szkodę. Zbierz to, co masz: rachunki, zniszczone rzeczy, protokół administracji lub straży i oświadczenia sąsiadów. Bez zdjęć trudniej jednak wykazać rozmiar szkody." },
    { pytanie: "Wynajmuję mieszkanie. Kto zgłasza szkodę?", odpowiedz: "Za ściany i podłogi odpowiada zwykle polisa właściciela, a za Twoje rzeczy Twoja. Powiadom właściciela od razu i zgłoście szkodę osobno." },
    { pytanie: "Ile mam czasu, żeby upomnieć się o odszkodowanie?", odpowiedz: "Roszczenia z polisy przedawniają się co do zasady po 3 latach (art. 819 Kodeksu cywilnego). Samą szkodę zgłoś jednak od razu, bo termin zgłoszenia w OWU jest dużo krótszy." },
    { pytanie: "W jakim czasie ubezpieczyciel odpowiada na reklamację?", odpowiedz: "Ma 30 dni, a w skomplikowanej sprawie do 60, o czym musi Cię uprzedzić. Jeśli nie odpowie w terminie, reklamację uważa się za uznaną, choć o kwotę może się jeszcze spierać w sądzie." },
    { pytanie: "Czy mogę sam wybrać firmę sprzątającą?", odpowiedz: "Zwykle tak, ale sprawdź OWU. Niektóre polisy pokrywają usługę tylko wtedy, gdy zleci ją ubezpieczyciel. Przed sprzątaniem zapytaj też o limit kosztów." },
    { pytanie: "Mam kredyt i cesję polisy na bank. Kto dostanie pieniądze?", odpowiedz: "Zależy od umowy cesji. Przy mniejszych szkodach bank często zgadza się na wypłatę Tobie, przy większych pieniądze mogą trafić do niego. Zadzwoń do banku zaraz po zgłoszeniu szkody." },
  ],
};
