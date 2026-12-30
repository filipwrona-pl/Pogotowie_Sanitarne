import { opinia, type Opinia, type TrescOkolic, type TrescOpinii } from "./CzesciGrup";

// Opinie i opisy czterech głównych usług na podstronach miast. Podpis opinii zawsze pokazuje, skąd ona jest.
// Katowice mają opinie we własnej sekcji, Zakopane własną listę miejscowości.
type TrescMiasta = {
  start: Opinia;
  opinie?: TrescOpinii;
  okolice?: TrescOkolic;
  uslugi: { naglowek: string; opisy: [nazwa: string, tekst: string][] };
};

export const trescMiast: Record<string, TrescMiasta> = {
  gliwice: {
    start: opinia("Agnieszka", "Jastrzębie-Zdrój"),
    opinie: {
      naglowek: "Opinie z miast wokół Gliwic",
      duza: opinia("Jola", "Bytom"),
      male: [opinia("Ewa", "Chorzów"), opinia("Józek", "Katowice"), opinia("Aneta", "Katowice")],
      tlo: "czern",
      uklad: "obok",
    },
    okolice: {
      naglowek: "Sprzątanie|po zgonie, zalaniu i pożarze w okolicach Gliwic",
      miejsca: [
        ["Zabrze i Ruda Śląska", "Sprzątamy mieszkania w blokach i familokach. Powiedz, czy budynkiem zarządza gmina, spółdzielnia czy wspólnota."],
        ["Bytom i Tarnowskie Góry", "Z Bytomia mamy opinię o [zwalczaniu owadów](/dezynsekcja). Przyjeżdżamy też po zgonie, zalaniu i pożarze."],
        ["Pyskowice i Knurów", "Oprócz sprzątania [opróżniamy](/oproznianie-mieszkan-i-pustostanow) tam mieszkania, piwnice i garaże. Stare [meble wywozimy](/wywoz-odpadow)."],
        ["Rybnik i Mikołów", "Przy większym domu wyślij nam zdjęcia mailem. Łatwiej wtedy ustalić, ile osób i jakie auto przyjedzie."],
      ],
    },
    uslugi: {
      naglowek: "Sprzątanie specjalistyczne w Gliwicach",
      opisy: [
        [
          "Sprzątanie po zgonie w Gliwicach",
          "Zadzwoń, gdy służby zakończą pracę i można wejść do mieszkania. Powiedz, ile czasu minęło od śmierci i na którym piętrze to jest. Czyścimy i dezynfekujemy podłogę, ściany i meble, a materac i wykładzinę, których nie da się uratować, możemy zabrać. Więcej piszemy przy [sprzątaniu po zgonie](/sprzatanie-po-zgonie).",
        ],
        [
          "Sprzątanie po zalaniu w Gliwicach",
          "W domach zalewa zwykle piwnicę i garaż, w bloku mieszkanie pod awarią. Zbieramy wodę i błoto, wynosimy zniszczone rzeczy, myjemy i dezynfekujemy. Jeśli wybiły ścieki, powiedz o tym od razu. Zobacz, jak wygląda [sprzątanie po zalaniu](/sprzatanie-po-zalaniu).",
        ],
        [
          "Sprzątanie po pożarze w Gliwicach",
          "Nie wycieraj sadzy mokrą szmatą, bo wetrzesz ją w ścianę. Zamknij drzwi do czystych pokoi i zadzwoń. [Po pożarze](/sprzatanie-po-pozarze) zbieramy sadzę, myjemy powierzchnie i usuwamy zapach spalenizny.",
        ],
        [
          "Sprzątanie z ubezpieczenia w Gliwicach",
          "Zanim cokolwiek wyrzucisz, zrób zdjęcia i zapytaj ubezpieczyciela, czy możesz zacząć porządki. Potem zadzwoń do nas z numerem szkody pod ręką. Resztę kroków opisujemy przy [sprzątaniu z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
        ],
      ],
    },
  },
  katowice: {
    start: opinia("Agnieszka", "Katowice"),
    okolice: {
      naglowek: "Sprzątanie|po zgonie, zalaniu i pożarze w okolicach Katowic",
      miejsca: [
        ["Chorzów i Siemianowice Śląskie", "Z Chorzowa mamy opinię o pracach na wysokości. Przyjeżdżamy tam także do mieszkań po zgonie i po zalaniu."],
        ["Sosnowiec i Dąbrowa Górnicza", "Dzwonisz w sprawie wieżowca? Podaj piętro i powiedz, czy działa winda, bo od tego zależy wynoszenie mebli."],
        ["Tychy i Mikołów", "Sprzątamy mieszkania na osiedlach i domy z zalaną piwnicą. Po pożarze usuwamy sadzę i zapach dymu."],
        ["Mysłowice i Jaworzno", "Jeśli klucze ma ktoś z rodziny albo administrator, podaj nam jego numer. Nie musisz być na miejscu."],
      ],
    },
    uslugi: {
      naglowek: "Sprzątanie specjalistyczne w Katowicach",
      opisy: [
        [
          "Sprzątanie po zgonie w Katowicach",
          "W bloku zapach wychodzi na klatkę przez wentylację i szczelinę pod drzwiami. Najpierw usuwamy to, co go wydziela, potem dezynfekujemy pokój i zajmujemy się powietrzem. Na podstawie rocznej umowy robiliśmy to także w budynkach komunalnych. Przeczytaj, [co obejmuje sprzątanie po zgonie](/sprzatanie-po-zgonie).",
        ],
        [
          "Sprzątanie po zalaniu w Katowicach",
          "Gdy woda przeszła przez kilka pięter, każdy lokator zgłasza swoje mieszkanie, a klatkę i korytarz piwnicy administrator. Umówcie się na wspólny termin i powiedzcie nam, ile miejsc trzeba [posprzątać po zalaniu](/sprzatanie-po-zalaniu).",
        ],
        [
          "Sprzątanie po pożarze w Katowicach",
          "Sadza osiada też w szafach, za meblami i w kratkach wentylacyjnych. Dlatego [po pożarze](/sprzatanie-po-pozarze) sprawdzamy całe mieszkanie, także pokoje, do których ogień nie dotarł.",
        ],
        [
          "Sprzątanie z ubezpieczenia w Katowicach",
          "Zapisz, z kim rozmawiałeś u ubezpieczyciela i na co się zgodził. Z tą informacją łatwiej ustalić, co sprzątamy od razu, a co musi poczekać na oględziny. Zobacz, [od czego zacząć](/sprzatanie-z-ubezpieczenia).",
        ],
      ],
    },
  },
  wroclaw: {
    start: opinia("Agnieszka", "Katowice"),
    opinie: {
      naglowek: "Co piszą o nas klienci",
      duza: opinia("Kasia", "Warszawa"),
      male: [opinia("Józek", "Katowice"), opinia("Alicja", "Piotrków Trybunalski"), opinia("Bartłomiej", "Przemyśl")],
      tlo: "jasne",
      bezGory: true,
      uklad: "obok",
    },
    okolice: {
      naglowek: "Sprzątanie|po zgonie, zalaniu i pożarze w okolicach Wrocławia",
      miejsca: [
        ["Oleśnica i Długołęka", "Przyjeżdżamy do domów i mieszkań. Powiedz, czy przy budynku zmieści się auto dostawcze."],
        ["Oława i Siechnice", "Po ulewie sprzątamy piwnice, garaże i partery. Zadzwoń, gdy woda przestanie napływać."],
        ["Trzebnica i Brzeg Dolny", "Bliska osoba mieszkała sama w domu? Posprzątamy po zgonie, a potem możemy opróżnić budynek."],
        ["Kąty Wrocławskie i Sobótka", "Po pożarze domu lub budynku gospodarczego poczekaj, aż straż pozwoli wejść, i zrób zdjęcia."],
      ],
    },
    uslugi: {
      naglowek: "Sprzątanie specjalistyczne we Wrocławiu",
      opisy: [
        [
          "Sprzątanie po zgonie we Wrocławiu",
          "Dzwoni do nas rodzina, właściciel albo administrator. Zapytamy, czy służby zakończyły już pracę i kto ma klucze. Zaczynamy od miejsca zdarzenia, a dokumenty, zdjęcia i pamiątki odkładamy na bok. Cały przebieg opisujemy na stronie [sprzątanie po zgonie](/sprzatanie-po-zgonie).",
        ],
        [
          "Sprzątanie po zalaniu we Wrocławiu",
          "W kamienicy woda wsiąka w stropy i wychodzi u sąsiada dopiero po kilku godzinach. Uprzedź go i zrób zdjęcia u siebie. [Po zalaniu](/sprzatanie-po-zalaniu) zbieramy wodę, wynosimy to, co nasiąkło, i dezynfekujemy pomieszczenia.",
        ],
        [
          "Sprzątanie po pożarze we Wrocławiu",
          "Do lokalu wejdź dopiero za zgodą straży. Nie włączaj światła ani sprzętów, dopóki elektryk nie sprawdzi instalacji. My [usuwamy sadzę i zapach dymu](/sprzatanie-po-pozarze) z mieszkań, klatek i lokali usługowych.",
        ],
        [
          "Sprzątanie z ubezpieczenia we Wrocławiu",
          "Szkodę w ścianach i podłogach zgłasza zwykle właściciel, a w swoich rzeczach najemca. Ustalcie to przed naszym przyjazdem, żeby nikt nie wyrzucił czegoś, co ma obejrzeć rzeczoznawca. Pomoże Ci strona o [sprzątaniu z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
        ],
      ],
    },
  },
  zakopane: {
    start: opinia("Kasia", "Warszawa"),
    opinie: {
      naglowek: "Tak oceniają nas klienci",
      duza: opinia("Alicja", "Piotrków Trybunalski"),
      male: [opinia("Ewa", "Chorzów"), opinia("Bartłomiej", "Przemyśl"), opinia("Agnieszka", "Katowice")],
      tlo: "jasne",
      bezGory: true,
      uklad: "szeroki",
    },
    uslugi: {
      naglowek: "Sprzątanie specjalistyczne|w Zakopanem i na Podhalu",
      opisy: [
        [
          "Sprzątanie po zgonie w Zakopanem",
          "Gdy ktoś zmarł w pokoju na wynajem, zamknij go i nie wpuszczaj tam obsługi. [Po zgonie](/sprzatanie-po-zgonie) sprzątamy i dezynfekujemy pokój, a potem usuwamy zapach. Przez telefon ustalimy, o której godzinie najlepiej przyjechać.",
        ],
        [
          "Sprzątanie po zalaniu w Zakopanem",
          "Zimą w nieogrzewanym domu pękają rury, a wiosną woda z topniejącego śniegu wchodzi do piwnic. Zbieramy ją, wynosimy mokre dywany i meble, sprzątamy i dezynfekujemy. Zobacz, jak wygląda [sprzątanie po zalaniu](/sprzatanie-po-zalaniu).",
        ],
        [
          "Sprzątanie po pożarze w Zakopanem",
          "W drewnianym domu dym wchodzi w bale, boazerię i szczeliny między deskami. Nie myj ich wodą na własną rękę, bo sadza wsiąknie głębiej. Przeczytaj, co robimy [po pożarze](/sprzatanie-po-pozarze).",
        ],
        [
          "Sprzątanie z ubezpieczenia w Zakopanem",
          "Jeśli wynajmujesz dom turystom, sprawdź, czy polisa to obejmuje. Zapytaj też, czy ubezpieczyciel chce obejrzeć szkodę na miejscu, czy wystarczą zdjęcia. Dalej poprowadzi Cię strona o [sprzątaniu z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
        ],
      ],
    },
  },
};

const ADRESY = ["/sprzatanie-po-zgonie", "/sprzatanie-po-zalaniu", "/sprzatanie-po-pozarze", "/sprzatanie-z-ubezpieczenia"];

export const uslugiMiasta = (slug: string) => {
  const { naglowek, opisy } = trescMiast[slug].uslugi;
  return { naglowek, lista: opisy.map(([nazwa, opis], i) => ({ nazwa, opis, href: ADRESY[i] })) };
};
