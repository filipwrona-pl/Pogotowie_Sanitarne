import type { StaticImageData } from "next/image";
import karaluch from "./owady/karaluch.svg";
import karaluchMaly from "./owady/karaluch-maly.svg";
import karaluchSylwetka from "./owady/karaluch-sylwetka.svg";
import mrowka from "./owady/mrowka.svg";
import mrowkaMaly from "./owady/mrowka-maly.svg";
import mrowkaSylwetka from "./owady/mrowka-sylwetka.svg";
import pchla from "./owady/pchla.svg";
import pchlaMaly from "./owady/pchla-maly.svg";
import pchlaSylwetka from "./owady/pchla-sylwetka.svg";
import pluskwa from "./owady/pluskwa.svg";
import pluskwaMaly from "./owady/pluskwa-maly.svg";
import pluskwaSylwetka from "./owady/pluskwa-sylwetka.svg";
import prusak from "./owady/prusak.svg";
import prusakMaly from "./owady/prusak-maly.svg";
import prusakSylwetka from "./owady/prusak-sylwetka.svg";
import rybik from "./owady/rybik.svg";
import rybikMaly from "./owady/rybik-maly.svg";
import rybikSylwetka from "./owady/rybik-sylwetka.svg";

export type Owad = {
  klucz: string;
  nazwa: string;
  lacina: string;
  rozmiar: string;
  mm: number; // długość ciała na podziałce
  poczatek: number; // gdzie na rysunku zaczyna się głowa, w części jego długości
  cialo: number; // jaką część długości rysunku zajmuje samo ciało
  zBoku?: boolean; // rysunek leży już poziomo
  duzy: StaticImageData;
  maly: StaticImageData;
  sylwetka: StaticImageData;
  alt: string;
  gdzie: string;
  poCzym: string;
  nieRob: string;
};

export const owady: Owad[] = [
  {
    klucz: "pluskwa",
    nazwa: "Pluskwa",
    lacina: "Cimex lectularius",
    rozmiar: "5–7 mm",
    mm: 6,
    poczatek: 0.084,
    cialo: 0.858,
    duzy: pluskwa,
    maly: pluskwaMaly,
    sylwetka: pluskwaSylwetka,
    alt: "Rysunek pluskwy z góry: owalne, płaskie ciało, sześć nóg i czteroczłonowe czułki",
    gdzie: "Szwy materaca, stelaż łóżka i szpary za zagłówkiem.",
    poCzym: "Brązowa, płaska, bez skrzydeł. Na pościeli zostawia ciemne kropki i ślady krwi, a przy łóżku jasne wylinki.",
    nieRob: "Nie przenoś się z pościelą do innego pokoju, bo pluskwy pójdą za Tobą.",
  },
  {
    klucz: "prusak",
    nazwa: "Prusak",
    lacina: "Blattella germanica",
    rozmiar: "13–16 mm",
    mm: 14.5,
    poczatek: 0.126,
    cialo: 0.79,
    duzy: prusak,
    maly: prusakMaly,
    sylwetka: prusakSylwetka,
    alt: "Rysunek prusaka z góry: wąskie ciało ze skrzydłami, dwa ciemne paski za głową i długie czułki",
    gdzie: "Za lodówką, pod zlewem i przy zmywarce.",
    poCzym: "Jasnobrązowy, z dwoma ciemnymi paskami za głową. Ucieka, gdy zapalisz światło.",
    nieRob: "Nie pryskaj sprayem ze sklepu. Część owadów schowa się głębiej w szparach.",
  },
  {
    klucz: "karaluch",
    nazwa: "Karaluch",
    lacina: "Blatta orientalis",
    rozmiar: "25–30 mm",
    mm: 27,
    poczatek: 0.116,
    cialo: 0.786,
    duzy: karaluch,
    maly: karaluchMaly,
    sylwetka: karaluchSylwetka,
    alt: "Rysunek samicy karalucha z góry: szerokie ciemne ciało, krótkie skrzydła i długie czułki",
    gdzie: "Piwnica, parter, kratki ściekowe i miejsca przy rurach.",
    poCzym: "Prawie czarny i błyszczący. Samica ma tylko zawiązki skrzydeł.",
    nieRob: "Nie zostawiaj wody pod cieknącą rurą ani na dnie zlewu.",
  },
  {
    klucz: "pchla",
    nazwa: "Pchła",
    lacina: "Ctenocephalides felis",
    rozmiar: "1–3 mm",
    mm: 2.5,
    poczatek: 0.145,
    cialo: 0.745,
    zBoku: true,
    duzy: pchla,
    maly: pchlaMaly,
    sylwetka: pchlaSylwetka,
    alt: "Rysunek pchły z boku: ciało spłaszczone z boków, grzebienie kolców przy głowie i mocne tylne nogi",
    gdzie: "Legowisko psa lub kota, dywan, kanapa i szpary w podłodze.",
    poCzym: "Ciemnobrązowa, bez skrzydeł, wysoko skacze. Gryzie najczęściej w kostki.",
    nieRob: "Nie pomijaj zwierzęcia. O środek dla psa lub kota zapytaj weterynarza.",
  },
  {
    klucz: "rybik",
    nazwa: "Rybik",
    lacina: "Lepisma saccharinum",
    rozmiar: "10–15 mm",
    mm: 12,
    poczatek: 0.167,
    cialo: 0.54,
    duzy: rybik,
    maly: rybikMaly,
    sylwetka: rybikSylwetka,
    alt: "Rysunek rybika z góry: ciało zwężone ku tyłowi, pokryte łuskami, z trzema nitkami na końcu",
    gdzie: "Łazienka, toaleta, szpary przy listwach i półki z książkami.",
    poCzym: "Srebrny, z trzema nitkami na końcu ciała. Wychodzi nocą i szybko ucieka.",
    nieRob: "Nie trzymaj papieru i kartonów w wilgotnym pomieszczeniu.",
  },
  {
    klucz: "mrowka",
    nazwa: "Mrówka",
    lacina: "Monomorium pharaonis",
    rozmiar: "ok. 2 mm",
    mm: 2,
    poczatek: 0.107,
    cialo: 0.867,
    duzy: mrowka,
    maly: mrowkaMaly,
    sylwetka: mrowkaSylwetka,
    alt: "Rysunek mrówki faraona z góry: duża głowa, załamane czułki, dwa węzły między tułowiem a odwłokiem",
    gdzie: "Kuchnia, okolice rur, listwy i gniazdka.",
    poCzym: "W blokach bywa to mrówka faraona: żółtobrązowa i maleńka. Chodzi stałą ścieżką do jedzenia.",
    nieRob: "Nie pryskaj sprayem. Kolonia może się podzielić i założyć nowe gniazda.",
  },
];
