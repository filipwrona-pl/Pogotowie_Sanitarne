import { firma } from "./dane";

export type Dzial = { nazwa: string; sprawy: string[]; telefon?: string; email: string };

const [zarzad, organizacyjny] = firma.biuro;

export const dzialy: Dzial[] = [
  {
    nazwa: "Biuro Zarządu",
    sprawy: [
      "Współpracy strategicznej oraz kluczowych partnerstw biznesowych.",
      "Relacji inwestorskich, medialnych i wizerunkowych.",
      "Korespondencji kierowanej bezpośrednio do Właściciela Firmy.",
      "Umawiania spotkań, zlecenia audytu przez krajowego konsultanta ds. dezynfekcji funeralnej, audytora systemu HACCP, biologa terenowego.",
    ],
    telefon: zarzad,
    email: firma.email,
  },
  {
    nazwa: "Dział Organizacyjny",
    sprawy: [
      "Ogólnych zapytań administracyjnych i funkcjonowania biura.",
      "Obiegu dokumentów, przesyłek kurierskich oraz korespondencji ogólnej.",
      "Rekrutacji, spraw kadrowych.",
      "Obsługi zawartych umów.",
    ],
    telefon: organizacyjny,
    email: firma.email,
  },
  {
    nazwa: "Dział Prawny i Księgowości",
    sprawy: [
      "Rozliczeń finansowych, faktur, płatności oraz potwierdzeń sald.",
      "Dokumentacji księgowej, podatkowej oraz windykacji należności.",
      "Opiniowania, zawierania i aneksowania umów.",
      "Kwestii formalno-prawnych, roszczeń, ochrony danych osobowych.",
      "Rozliczeń ubezpieczeniowych.",
    ],
    telefon: zarzad,
    email: "ksiegowosc@pogotowiesanitarne.pl",
  },
  {
    nazwa: "Dział Handlowy i Zamówień Publicznych",
    sprawy: [
      "Przygotowania indywidualnej wyceny i oferty handlowej dla firm oraz klientów instytucjonalnych.",
      "Nawiązania stałej współpracy w zakresie świadczenia naszych usług.",
      "Postępowań przetargowych, zapytań ofertowych.",
    ],
    telefon: zarzad,
    email: firma.emailOferty,
  },
  {
    nazwa: "Dział Zakupów i Rozwoju",
    sprawy: [
      "Ofert dostawców sprzętu, środków chemicznych, materiałów eksploatacyjnych i technologii.",
      "Nawiązania współpracy podwykonawczej.",
      "Wdrażania nowych rozwiązań, innowacji oraz projektów rozwojowych.",
      "Optymalizacji procesów w ramach łańcucha dostaw.",
    ],
    email: "zakupy@pogotowiesanitarne.pl",
  },
  {
    nazwa: "Dział Operacyjny Usług DDD",
    sprawy: [
      "Bieżącej realizacji, harmonogramów i koordynacji zabiegów dezynfekcji, dezynsekcji oraz deratyzacji.",
      "Zgłoszeń interwencyjnych wymagających pilnego zwalczania szkodników.",
      "Monitoringu aktywności szkodników (systemy IPM / HACCP) oraz dokumentacji po zabiegach.",
      "Konsultacji technicznych dotyczących zabezpieczenia obiektów przed szkodnikami.",
    ],
    telefon: zarzad,
    email: firma.email,
  },
  {
    nazwa: "Dział Operacyjny Usług Komunalnych",
    sprawy: [
      "Bieżącej obsługi odbioru i transportu odpadów.",
      "Utrzymania czystości i porządku na terenach zewnętrznych, osiedlach oraz w przestrzeni miejskiej.",
      "Pielęgnacji terenów zielonych oraz zimowego utrzymania dróg i chodników (odśnieżanie).",
      "Zgłaszania uwag, reklamacji prac porządkowych.",
    ],
    telefon: zarzad,
    email: firma.email,
  },
  {
    nazwa: "Dział Operacyjny Usług Specjalistycznych",
    sprawy: [
      "Realizacji niestandardowych i zaawansowanych technologicznie zleceń porządkowych oraz technicznych.",
      "Czyszczenia przemysłowego, prac na wysokościach, odśnieżania lądowisk, czyszczenia rynien, odśnieżania dachów i usuwania sopli.",
      "Koordynacji prac.",
    ],
    telefon: zarzad,
    email: firma.email,
  },
];

export const oddzialy = [
  { nazwa: "Oddział Małopolski", adres: "ul. Orkana 2, 34-500 Zakopane", telefon: "505 424 405", email: "zakopane@pogotowiesanitarne.pl" },
  { nazwa: "Oddział Dolnośląski", adres: "ul. Św. Mikołaja 8, 50-529 Wrocław", telefon: "500 088 458", email: "wroclaw@pogotowiesanitarne.pl" },
];
