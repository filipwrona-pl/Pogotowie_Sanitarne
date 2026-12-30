import { firma } from "./dane";
import { DNI_ZGODY, narzedziaStatystyk, pomiar, statystyki } from "./pomiar";

// Treść polityki prywatności. Opis odbiorców i limitu formularza musi zgadzać się z kodem: przy nowym
// dostawcy zmienić też ten plik i datę. Fragmenty o statystykach zależą od lib/pomiar.ts.

export const aktualizacja = { data: "2026-12-30", opis: "30 grudnia 2026" };

export const administrator = {
  nazwa: "Pogotowie Sanitarne Bartłomiej Wójcik",
  adres: `${firma.biura[0].ulica}, ${firma.biura[0].miasto}`,
  nip: firma.nip,
  regon: "241269103",
};

export const skrot = [
  ["Dane z formularza", "Używamy ich, żeby oddzwonić i ustalić zlecenie. Nie wysyłamy reklam i nie sprzedajemy danych."],
  statystyki
    ? ["Statystyki za zgodą", "Odwiedziny liczymy dopiero, gdy klikniesz „Akceptuję”. Po odmowie strona działa tak samo."]
    : ["Bez cookies i statystyk", "Strona nie śledzi Cię i niczego nie zapisuje w przeglądarce, dlatego nie ma tu banera zgody."],
  ["Usunięcie danych", `Napisz na ${firma.email}. Odpowiemy najpóźniej w ciągu miesiąca.`],
] as const;

export type Wiersz = { nazwa: string; tekst: string; pola?: [etykieta: string, wartosc: string][] };
export type Blok =
  | { typ: "tekst"; tekst: string }
  | { typ: "podtytul"; tekst: string }
  | { typ: "lista"; punkty: string[] }
  | { typ: "wiersze"; wiersze: Wiersz[] }
  | { typ: "dane" }
  | { typ: "zgoda" }
  | { typ: "ramka"; id: string; naglowek: string; tekst: string };

export type Rozdzial = { id: string; tytul: string; bloki: Blok[] };

const kiedy = <T,>(warunek: unknown, ...elementy: T[]): T[] => (warunek ? elementy : []);

const odbiorcyUsa = pomiar.google ? "Cloudflare, Resend i Google" : "Cloudflare i Resend";

const cookies: Blok[] = statystyki
  ? [
      {
        typ: "tekst",
        tekst: `Bez Twojej zgody strona nie zapisuje plików cookies i nie uruchamia statystyk. Jeśli klikniesz „Akceptuję”, włączymy ${narzedziaStatystyk}. W przeglądarce mogą się wtedy znaleźć:`,
      },
      {
        typ: "wiersze",
        wiersze: [
          {
            nazwa: "zgoda-statystyka",
            tekst: `Nasz wpis w pamięci przeglądarki. Pamięta Twój wybór, jego datę i narzędzia, których dotyczył, żeby nie pytać przy każdej wizycie. Jest konieczny do obsługi zgody. Zapytamy ponownie po ${DNI_ZGODY} dniach albo wtedy, gdy dodamy nowe narzędzie.`,
          },
          ...kiedy(pomiar.google, {
            nazwa: `_ga oraz _ga_${pomiar.google.replace(/^G-/, "")}`,
            tekst: `Pliki cookies Google Analytics. Odróżniają przeglądarki i kolejne wizyty losowym numerem. Tylko za zgodą, najdłużej ${DNI_ZGODY} dni.`,
          }),
        ],
      },
      ...kiedy<Blok>(pomiar.cloudflare, {
        typ: "tekst",
        tekst:
          "Cloudflare Web Analytics nie zapisuje plików cookies. Odczytuje jednak z przeglądarki na przykład czas wczytania strony, dlatego jego także włączamy dopiero za zgodą.",
      }),
      { typ: "podtytul", tekst: "Jak zmienić decyzję" },
      {
        typ: "tekst",
        tekst:
          "Zgodę wycofasz tym przyciskiem albo takim samym w stopce każdej strony. Usuniemy wtedy cookies Google Analytics i wyłączymy statystyki. Nie wpływa to na zgodność z prawem tego, co działo się wcześniej. Dane o wcześniejszych wizytach znikną po czasie podanym w części „Po co nam dane i jak długo je trzymamy”. Cookies skasujesz i zablokujesz też w ustawieniach przeglądarki, także zanim odpowiesz na pytanie o zgodę.",
      },
      { typ: "zgoda" },
      {
        typ: "tekst",
        tekst:
          "Zgody na zapis i odczyt danych w przeglądarce wymaga art. 399 Prawa komunikacji elektronicznej. Nie używamy pikseli reklamowych ani wtyczek serwisów społecznościowych. Kroje pisma, zdjęcia i mapy wczytują się z tego samego adresu co strona.",
      },
    ]
  : [
      {
        typ: "tekst",
        tekst:
          "Ta strona nie używa plików cookies. Nie korzysta też z podobnej pamięci przeglądarki, narzędzi statystycznych, pikseli reklamowych ani wtyczek serwisów społecznościowych. Kroje pisma, zdjęcia i mapy wczytują się z tego samego adresu co strona.",
      },
      {
        typ: "tekst",
        tekst:
          "Jeśli kiedyś dodamy statystyki albo inne narzędzia, które nie są konieczne do działania strony, najpierw zapytamy Cię o zgodę. Wymaga tego art. 399 Prawa komunikacji elektronicznej. Odmowa będzie tak samo łatwa jak zgoda.",
      },
    ];

export const rozdzialy: Rozdzial[] = [
  {
    id: "administrator",
    tytul: "Kto odpowiada za Twoje dane",
    bloki: [
      {
        typ: "tekst",
        tekst:
          "Administratorem Twoich danych osobowych jest Bartłomiej Wójcik, który prowadzi działalność gospodarczą pod firmą Pogotowie Sanitarne Bartłomiej Wójcik. W tym dokumencie piszemy krótko „my”.",
      },
      { typ: "dane" },
      {
        typ: "tekst",
        tekst: `W sprawach danych osobowych napisz na [${firma.email}](mailto:${firma.email}) albo wyślij list na adres siedziby. Nie wyznaczyliśmy inspektora ochrony danych, więc odpowiadamy na takie wiadomości sami.`,
      },
      {
        typ: "tekst",
        tekst:
          "Dane przetwarzamy zgodnie z RODO, czyli rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679, oraz z polskimi przepisami, w tym z ustawą o ochronie danych osobowych i Prawem komunikacji elektronicznej.",
      },
    ],
  },
  {
    id: "jakie-dane",
    tytul: "Jakie dane zbieramy",
    bloki: [
      {
        typ: "wiersze",
        wiersze: [
          {
            nazwa: "Formularz",
            tekst:
              "Rodzaj sprawy, miejscowość, imię, nazwisko i numer telefonu. Jeśli chcesz, także e-mail i opis sytuacji. Do zgłoszenia dołączamy adres podstrony, z której je wysłano.",
          },
          {
            nazwa: "Telefon i e-mail",
            tekst: "Twój numer albo adres e-mail oraz to, co nam przekażesz: dane kontaktowe, adres miejsca, opis i zdjęcia.",
          },
          {
            nazwa: "Zlecenie",
            tekst:
              "Dane do umowy i rozliczenia: imię i nazwisko albo nazwa firmy, adres, NIP, zakres prac i płatności. Przy szkodzie z ubezpieczenia także numer szkody, jeśli go podasz.",
          },
          {
            nazwa: "Wejście na stronę",
            tekst:
              "Adres IP, czas wejścia, adres podstrony oraz informacje o przeglądarce i błędach połączenia. Bez tego serwer nie wyśle strony ani nie odeprze ataku. Gdy połączenie się nie uda, przeglądarka może sama zgłosić błąd do Cloudflare, które utrzymuje stronę.",
          },
          ...kiedy(statystyki, {
            nazwa: "Statystyki, tylko za zgodą",
            tekst:
              "Losowy numer przeglądarki, odwiedzane podstrony, źródło wejścia, rodzaj urządzenia i przeglądarki, przybliżona lokalizacja oraz to, czy ktoś kliknął numer telefonu lub wysłał formularz. Nie wysyłamy do statystyk treści formularza.",
          }),
        ],
      },
      {
        typ: "tekst",
        tekst:
          "Podanie danych jest dobrowolne. Bez rodzaju sprawy, miejscowości, imienia, nazwiska i telefonu nie wyślesz jednak formularza. Możesz wtedy po prostu zadzwonić. Dane do rachunku lub faktury są wymagane przez przepisy podatkowe.",
      },
    ],
  },
  {
    id: "cele",
    tytul: "Po co nam dane i jak długo je trzymamy",
    bloki: [
      {
        typ: "wiersze",
        wiersze: [
          {
            nazwa: "Odpowiedź na zgłoszenie i wycena",
            tekst: "Oddzwaniamy, pytamy o szczegóły i ustalamy termin.",
            pola: [
              [
                "Podstawa",
                "Działania przed zawarciem umowy, na Twoją prośbę (art. 6 ust. 1 lit. b RODO). Gdy piszesz w imieniu firmy, wspólnoty lub innej osoby: nasz uzasadniony interes, czyli odpowiedź na wiadomość (lit. f).",
              ],
              ["Jak długo", "Do 12 miesięcy od ostatniego kontaktu, jeśli nie dojdzie do zlecenia."],
            ],
          },
          {
            nazwa: "Wykonanie zlecenia",
            tekst: "Umawiamy przyjazd, wykonujemy prace i kontaktujemy się z osobą, która otworzy nam drzwi.",
            pola: [
              [
                "Podstawa",
                "Umowa z Tobą (art. 6 ust. 1 lit. b RODO). Dane osób wskazanych do kontaktu: nasz uzasadniony interes, czyli sprawne wykonanie zlecenia (lit. f).",
              ],
              ["Jak długo", "Przez czas zlecenia, a potem do przedawnienia roszczeń."],
            ],
          },
          {
            nazwa: "Rachunki i podatki",
            tekst: "Wystawiamy dokumenty sprzedaży i prowadzimy księgi.",
            pola: [
              ["Podstawa", "Obowiązek prawny, głównie przepisy podatkowe i o rachunkowości (art. 6 ust. 1 lit. c RODO)."],
              ["Jak długo", "5 lat od końca roku, w którym minął termin zapłaty podatku."],
            ],
          },
          {
            nazwa: "Roszczenia i reklamacje",
            tekst: "Wyjaśniamy reklamacje, dochodzimy należności i bronimy się przed roszczeniami.",
            pola: [
              ["Podstawa", "Nasz uzasadniony interes, czyli ochrona praw firmy (art. 6 ust. 1 lit. f RODO)."],
              ["Jak długo", "Do przedawnienia roszczeń. Zwykle trwa to od 2 do 6 lat, a jeśli toczy się sprawa, do jej zakończenia."],
            ],
          },
          {
            nazwa: "Bezpieczeństwo strony",
            tekst: "Chronimy formularz przed spamem, a stronę przed atakami i awariami.",
            pola: [
              ["Podstawa", "Nasz uzasadniony interes, czyli bezpieczne działanie strony (art. 6 ust. 1 lit. f RODO)."],
              ["Jak długo", "Adres IP w liczniku zgłoszeń z formularza: do 20 minut, a w kopiach do odtwarzania danych u Cloudflare do 30 dni. Techniczne zapisy serwera: do 7 dni."],
            ],
          },
          ...kiedy<Wiersz>(statystyki, {
            nazwa: "Statystyki odwiedzin",
            tekst: "Sprawdzamy, które strony pomagają znaleźć pomoc, a które trzeba poprawić.",
            pola: [
              ["Podstawa", "Twoja zgoda (art. 6 ust. 1 lit. a RODO). Możesz ją wycofać w każdej chwili."],
              [
                "Jak długo",
                [
                  pomiar.google && "Dane o wizytach w Google Analytics: 2 miesiące, a kasowanie odbywa się raz w miesiącu. Potem zostają zbiorcze raporty.",
                  pomiar.cloudflare && "Cloudflare Web Analytics: do 6 miesięcy.",
                ]
                  .filter(Boolean)
                  .join(" "),
              ],
            ],
          }),
        ],
      },
      {
        typ: "tekst",
        tekst:
          "Nie profilujemy Cię i nie podejmujemy decyzji, które opierałyby się tylko na automatycznym przetwarzaniu danych i miały dla Ciebie skutki prawne. Automatycznie działa jedynie limit wysłanych formularzy. Gdy go przekroczysz, spróbuj po 10 minutach albo zadzwoń.",
      },
    ],
  },
  {
    id: "odbiorcy",
    tytul: "Komu przekazujemy dane",
    bloki: [
      {
        typ: "tekst",
        tekst: "Dane dostają tylko firmy i osoby, które pomagają nam prowadzić stronę i wykonywać zlecenia, oraz instytucje, gdy wymaga tego prawo:",
      },
      {
        typ: "wiersze",
        wiersze: [
          {
            nazwa: "Cloudflare, Inc.",
            tekst: "Utrzymuje stronę i chroni ją przed atakami. Przechodzi przez nią także treść formularza."
              + (pomiar.cloudflare ? " Za Twoją zgodą liczy też odwiedziny." : ""),
          },
          {
            nazwa: "Resend (Plus Five Five, Inc.)",
            tekst: "Dostarcza zgłoszenie z formularza na naszą skrzynkę e-mail. Kopię wiadomości przechowuje w USA przez 30 dni, a w kopiach zapasowych jeszcze do 7 dni.",
          },
          { nazwa: "home.pl S.A.", tekst: "Prowadzi naszą pocztę." },
          ...kiedy(pomiar.google, {
            nazwa: "Google Ireland Limited",
            tekst: "Prowadzi Google Analytics. Dostaje dane o wizycie tylko wtedy, gdy zgodzisz się na statystyki.",
          }),
          { nazwa: "Obsługa firmy", tekst: "Biuro rachunkowe, osoba opiekująca się stroną, a w razie sporu prawnik." },
          {
            nazwa: "Ubezpieczyciel",
            tekst: "Tylko wtedy, gdy rozliczasz szkodę z polisy i trzeba mu przekazać dokumenty zlecenia.",
          },
          { nazwa: "Urzędy, sądy i policja", tekst: "Gdy przepisy nakazują nam przekazać dane." },
        ],
      },
      { typ: "podtytul", tekst: "Dane w Stanach Zjednoczonych" },
      {
        typ: "tekst",
        tekst:
          `${odbiorcyUsa} przetwarzają dane także w USA, czyli poza Europejskim Obszarem Gospodarczym. Firmy te uczestniczą w programie Data Privacy Framework, który Komisja Europejska uznała za zapewniający odpowiednią ochronę (decyzja 2023/1795). Mają też w umowach standardowe klauzule ochrony danych zatwierdzone przez Komisję.`,
      },
      {
        typ: "tekst",
        tekst:
          `Uczestników programu sprawdzisz na [dataprivacyframework.gov](https://www.dataprivacyframework.gov/list). Klauzule są w umowach [Cloudflare](https://www.cloudflare.com/cloudflare-customer-dpa/)${pomiar.google ? "," : " i"} [Resend](https://resend.com/legal/dpa)${pomiar.google ? " i [Google](https://business.safety.google/adsprocessorterms/)" : ""}. Możesz też poprosić nas o ich kopię.`,
      },
    ],
  },
  {
    id: "prawa",
    tytul: "Jakie masz prawa",
    bloki: [
      {
        typ: "wiersze",
        wiersze: [
          { nazwa: "Dostęp", tekst: "Zapytasz, jakie dane o Tobie mamy, i dostaniesz ich kopię." },
          { nazwa: "Poprawienie", tekst: "Zmienimy błędne dane i uzupełnimy brakujące." },
          { nazwa: "Usunięcie", tekst: "Skasujemy dane, chyba że przepisy każą nam je zachować albo są potrzebne w sporze." },
          { nazwa: "Ograniczenie", tekst: "Na przykład na czas wyjaśniania, czy dane są poprawne, będziemy je tylko przechowywać." },
          {
            nazwa: "Przeniesienie",
            tekst: "Dane podane nam do umowy lub za zgodą, które mamy w systemie, wydamy w pliku albo prześlemy wskazanej firmie.",
          },
          ...kiedy(statystyki, {
            nazwa: "Wycofanie zgody",
            tekst: "Zgodę na statystyki wycofasz w stopce, przyciskiem „Ustawienia statystyk”.",
          }),
        ],
      },
      {
        typ: "ramka",
        id: "sprzeciw",
        naglowek: "Prawo do sprzeciwu",
        tekst:
          "Jeśli używamy danych na podstawie naszego uzasadnionego interesu, możesz się temu sprzeciwić z powodu swojej szczególnej sytuacji. Przestaniemy wtedy ich używać, chyba że mamy ważne powody, które przeważają nad Twoimi, albo dane są potrzebne do ustalenia, dochodzenia lub obrony roszczeń.",
      },
      {
        typ: "tekst",
        tekst: `Wystarczy wiadomość na [${firma.email}](mailto:${firma.email}). Odpowiemy bez zbędnej zwłoki, najpóźniej w ciągu miesiąca. Przy trudnej sprawie możemy wydłużyć ten czas o kolejne dwa miesiące, ale uprzedzimy Cię o tym. Realizacja praw jest bezpłatna. Jeśli nie będziemy pewni, kto pisze, możemy poprosić o potwierdzenie tożsamości.`,
      },
      { typ: "podtytul", tekst: "Skarga do urzędu" },
      {
        typ: "tekst",
        tekst:
          "Możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych, ul. Stanisława Moniuszki 1A, 00-014 Warszawa. Jak to zrobić, przeczytasz na [uodo.gov.pl](https://uodo.gov.pl).",
      },
    ],
  },
  {
    id: "cookies",
    tytul: statystyki ? "Cookies i statystyki" : "Pliki cookies",
    bloki: [
      ...cookies,
      {
        typ: "tekst",
        tekst:
          "Przeglądarka może przechować kopie zdjęć i plików, żeby strona szybciej się otwierała. To jej zwykła pamięć podręczna, którą wyczyścisz w ustawieniach.",
      },
      {
        typ: "tekst",
        tekst:
          "Linki do Fixly, CEIDG i innych serwisów otwierają strony, które mają własne zasady prywatności. Do chwili kliknięcia nic im nie wysyłamy.",
      },
      {
        typ: "tekst",
        tekst:
          "Korzystamy też z Google Search Console, które pokazuje zbiorczo, po jakich hasłach ludzie znajdują stronę w wyszukiwarce. Nie dostajemy stamtąd danych, po których można Cię rozpoznać, i nie wymaga to niczego w Twojej przeglądarce.",
      },
    ],
  },
  {
    id: "inne-osoby",
    tytul: "Dane innych osób i osób zmarłych",
    bloki: [
      {
        typ: "tekst",
        tekst:
          "Często dzwoni do nas ktoś z rodziny i podaje numer sąsiadki, która ma klucze, albo administratora budynku. Od osoby, która dzwoni, dostajemy wtedy zwykle imię, numer telefonu i adres. Używamy ich tylko do tego zlecenia, na podstawie naszego uzasadnionego interesu (art. 6 ust. 1 lit. f RODO). Uprzedź tę osobę, że przekazujesz nam jej imię, numer telefonu lub adres. Ona także ma prawa opisane na tej stronie.",
      },
      {
        typ: "tekst",
        tekst:
          "RODO nie obejmuje danych osób zmarłych. Mimo to informacje o zmarłym i jego mieszkaniu traktujemy jako poufne.",
      },
      {
        typ: "tekst",
        tekst:
          "W formularzu nie pisz o chorobach, przyczynie śmierci ani innych sprawach, które dotyczą zdrowia żyjących osób. Jeśli coś ma znaczenie dla bezpieczeństwa pracy, na przykład choroba zakaźna, powiedz nam o tym przez telefon, bez podawania nazwisk.",
      },
    ],
  },
  {
    id: "opinie",
    tytul: "Opinie klientów na stronie",
    bloki: [
      {
        typ: "tekst",
        tekst: `Treść opinii przepisujemy bez zmian z [naszego profilu na Fixly](${firma.fixlyUrl}). Obok podajemy imię, miasto i datę, które są tam publicznie widoczne, oraz rodzaj usługi, czasem nazwany naszymi słowami. Robimy to, żeby pokazać, jak oceniają nas klienci. To nasz uzasadniony interes (art. 6 ust. 1 lit. f RODO).`,
      },
      {
        typ: "tekst",
        tekst:
          "Wybieramy tylko część opinii, a wszystkie przeczytasz na Fixly. Średnia ocena i liczba opinii dotyczą całego profilu, także starszych opinii o usługach, których dziś nie oferujemy. Sami nie sprawdzamy dodatkowo, czy autor był naszym klientem. Zasady wystawiania opinii ustala Fixly.",
      },
      {
        typ: "tekst",
        tekst: `To Twoja opinia albo jesteś na zdjęciu i nie chcesz, żeby było na stronie? Napisz na [${firma.email}](mailto:${firma.email}). Opinię lub zdjęcie zostawimy najdłużej do czasu, gdy uwzględnimy Twój sprzeciw albo usuniemy je sami.`,
      },
    ],
  },
  {
    id: "regulamin",
    tytul: "Regulamin formularza",
    bloki: [
      {
        typ: "tekst",
        tekst:
          "Formularz kontaktowy to bezpłatna usługa świadczona drogą elektroniczną. Świadczymy ją zgodnie z ustawą z 18 lipca 2002 roku o świadczeniu usług drogą elektroniczną. Usługodawcą jest firma, której dane są na początku tej strony.",
      },
      {
        typ: "lista",
        punkty: [
          "Usługa zaczyna się, gdy wypełniasz formularz, i kończy, gdy go wyślesz albo zamkniesz stronę. Możesz przerwać w każdej chwili.",
          "Potrzebujesz internetu, aktualnej przeglądarki z włączoną obsługą JavaScript i numeru telefonu, na który oddzwonimy.",
          "Nie wpisuj treści bezprawnych ani cudzych danych bez powodu. Nie wysyłaj reklam.",
          "Wysłanie formularza nie jest zamówieniem i do niczego Cię nie zobowiązuje. Zakres prac i cenę ustalamy osobno.",
          `Jeśli formularz nie działa, napisz na ${firma.email} i opisz problem. Odpowiemy w ciągu 14 dni.`,
          "Połączenie ze stroną jest szyfrowane. Jak przy każdej usłudze w internecie, uważaj na fałszywe wiadomości i nie podawaj w formularzu haseł ani numerów kart.",
        ],
      },
    ],
  },
  {
    id: "zmiany",
    tytul: "Zmiany i źródło mapy",
    bloki: [
      {
        typ: "tekst",
        tekst: `Tę wersję opublikowaliśmy ${aktualizacja.opis} roku. Zmienimy ją, gdy zmieni się strona, dostawcy albo przepisy. Nową datę zobaczysz u góry.`,
      },
      {
        typ: "tekst",
        tekst:
          "Rzeźba terenu na mapach: dane Copernicus EU-DEM finansowane przez Unię Europejską oraz SRTM, U.S. Geological Survey.",
      },
    ],
  },
];
