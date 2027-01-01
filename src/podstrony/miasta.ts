import { podstronyMiast } from "@/lib/podstronyMiast";
import { grupyUslug } from "@/lib/dane";
import { opinia, type Opinia, type TrescOkolic, type TrescOpinii, type TrescPrac } from "./CzesciGrup";

// Opinie i opisy głównych usług na podstronach miast. Podpis opinii zawsze pokazuje, skąd ona jest.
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
      naglowek: "Sprzątanie w okolicach Gliwic",
      miejsca: [
        ["Zabrze i Ruda Śląska", "Sprzątamy mieszkania w blokach i familokach."],
        ["Bytom i Tarnowskie Góry", "W Bytomiu [zwalczaliśmy owady](/dezynsekcja). Sprzątamy tam też mieszkania po zmarłych i zalane piwnice."],
        ["Pyskowice i Knurów", "Oprócz sprzątania [opróżniamy](/oproznianie-mieszkan-i-pustostanow) tam mieszkania, piwnice i garaże. Stare [meble wywozimy](/wywoz-odpadow)."],
        ["Rybnik i Mikołów", "Przy większym domu wyślij nam zdjęcia mailem."],
      ],
    },
    uslugi: {
      naglowek: "Sprzątanie specjalistyczne|i inne usługi w Gliwicach",
      opisy: [
        [
          "Sprzątanie po zgonie w Gliwicach",
          "Czyścimy i dezynfekujemy pokój, a zniszczony materac i wykładzinę zabieramy.",
        ],
        [
          "Sprzątanie po zalaniu w Gliwicach",
          "Zbieramy wodę i błoto z mieszkań, piwnic i garaży, myjemy i dezynfekujemy.",
        ],
        [
          "Sprzątanie po pożarze w Gliwicach",
          "Zbieramy sadzę, myjemy ściany i usuwamy zapach spalenizny.",
        ],
      ],
    },
  },
  katowice: {
    start: opinia("Agnieszka", "Katowice"),
    okolice: {
      naglowek: "Sprzątanie w okolicach Katowic",
      miejsca: [
        ["Chorzów i Siemianowice Śląskie", "W Chorzowie pracowaliśmy na wysokości. Przyjeżdżamy tam także do mieszkań po zgonie i po zalaniu."],
        ["Sosnowiec i Dąbrowa Górnicza", "W wieżowcu podaj piętro i powiedz, czy działa winda."],
        ["Tychy i Mikołów", "Sprzątamy mieszkania na osiedlach i domy z zalaną piwnicą."],
        ["Mysłowice i Jaworzno", "Nie musisz być na miejscu, wystarczy numer do osoby z kluczami."],
      ],
    },
    uslugi: {
      naglowek: "Sprzątanie specjalistyczne|i inne usługi w Katowicach",
      opisy: [
        [
          "Sprzątanie po zgonie w Katowicach",
          "Dezynfekujemy pokój i usuwamy zapach, także w budynkach komunalnych.",
        ],
        [
          "Sprzątanie po zalaniu w Katowicach",
          "Zbieramy wodę, myjemy i dezynfekujemy, także kilka mieszkań w pionie.",
        ],
        [
          "Sprzątanie po pożarze w Katowicach",
          "Usuwamy sadzę także z szaf, zza mebli i z kratek wentylacyjnych.",
        ],
      ],
    },
  },
  wroclaw: {
    start: opinia("Agnieszka", "Katowice"),
    opinie: {
      naglowek: "Opinie klientów z Katowic i Warszawy",
      duza: opinia("Wojtek", "Katowice"),
      male: [opinia("Józek", "Katowice"), opinia("Kasia", "Warszawa")],
      tlo: "jasne",
      bezGory: true,
      uklad: "obok",
    },
    okolice: {
      naglowek: "Sprzątanie w okolicach Wrocławia",
      miejsca: [
        ["Oleśnica i Długołęka", "Przyjeżdżamy do domów i mieszkań, także opróżnić je z rzeczy."],
        ["Oława i Siechnice", "Po ulewie sprzątamy piwnice, garaże i partery."],
        ["Trzebnica i Brzeg Dolny", "Sprzątamy domy po zgonie, a potem możemy je opróżnić."],
        ["Kąty Wrocławskie i Sobótka", "Sprzątamy po pożarze domy i budynki gospodarcze."],
      ],
    },
    uslugi: {
      naglowek: "Sprzątanie specjalistyczne|i inne usługi we Wrocławiu",
      opisy: [
        [
          "Sprzątanie po zgonie we Wrocławiu",
          "Sprzątamy i dezynfekujemy, a dokumenty i pamiątki odkładamy na bok.",
        ],
        [
          "Sprzątanie po zalaniu we Wrocławiu",
          "Zbieramy wodę, wynosimy mokre rzeczy i dezynfekujemy mieszkania oraz piwnice.",
        ],
        [
          "Sprzątanie po pożarze we Wrocławiu",
          "Usuwamy sadzę i zapach dymu z mieszkań, klatek i lokali usługowych.",
        ],
      ],
    },
  },
  zakopane: {
    start: opinia("Kasia", "Warszawa"),
    opinie: {
      naglowek: "Opinie o nas z innych miast",
      duza: opinia("Alicja", "Piotrków Trybunalski"),
      male: [opinia("Ewa", "Chorzów"), opinia("Bartłomiej", "Przemyśl")],
      tlo: "jasne",
      bezGory: true,
      uklad: "szeroki",
    },
    uslugi: {
      naglowek: "Sprzątanie specjalistyczne|i inne usługi w Zakopanem",
      opisy: [
        [
          "Sprzątanie po zgonie w Zakopanem",
          "Sprzątamy i dezynfekujemy domy, apartamenty i pokoje na wynajem.",
        ],
        [
          "Sprzątanie po zalaniu w Zakopanem",
          "Zbieramy wodę, wynosimy mokre dywany i meble, także po pęknięciu rury zimą.",
        ],
        [
          "Sprzątanie po pożarze w Zakopanem",
          "Usuwamy sadzę i zapach dymu. Drewnianych ścian nie myj przed nami wodą.",
        ],
      ],
    },
  },
};

const ADRESY = ["sprzatanie-po-zgonie", "sprzatanie-po-zalaniu", "sprzatanie-po-pozarze"];

// Jedno zdanie o każdej z pozostałych usług.
const OPISY: Record<string, string> = {
  "sprzatanie-po-zbieraczach": "Mieszkania zagracone i zaniedbane.",
  "specjalistyczne-doczyszczanie": "Mocno zabrudzone mieszkania i lokale.",
  dezynfekcja: "Po zgonie, po ściekach i po chorobie.",
  dezynsekcja: "Pluskwy, prusaki, karaluchy, pchły, rybiki i mrówki.",
  deratyzacja: "Myszy i szczury w domach, piwnicach i firmach.",
  "ozonowanie-i-dezodoryzacja": "Zapach dymu, stęchlizny i zwierząt.",
  "wywoz-odpadow": "Meble, materace i stare sprzęty.",
  "oproznianie-mieszkan-i-pustostanow": "Mieszkania, piwnice, strychy i garaże.",
  "zabezpieczenie-przed-ptactwem": "Siatki, kolce i sprzątanie po gołębiach.",
  "czyszczenie-rynien": "Wybieramy liście i udrażniamy rury.",
  "mycie-okien-nieotwieranych": "Z ziemi albo z podnośnika.",
  "odsniezanie-dachow": "Usuwamy też sople i nawisy.",
  "usuwanie-graffiti": "Z tynku, cegły, kamienia i szkła.",
};

const wszystkie = grupyUslug.flatMap((g) => g.uslugi);

// Trzy główne usługi z nazwą miasta, a po nich pozostałe.
export const uslugiMiasta = (slug: string): TrescPrac => {
  const { naglowek, opisy } = trescMiast[slug].uslugi;
  const inne = podstronyMiast.find((m) => m.slug === slug)?.inne.slugi ?? [];
  return {
    naglowek,
    prace: [
      ...opisy.map(([nazwa, opis], i) => ({ nazwa, opis, slug: ADRESY[i] })),
      ...inne.flatMap((s) => wszystkie.filter((u) => u.slug === s).map((u) => ({ nazwa: u.nazwa, opis: OPISY[s], slug: s }))),
    ],
  };
};
