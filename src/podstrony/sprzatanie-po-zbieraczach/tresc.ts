import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Agnieszka", "Katowice");

export const opinie: TrescOpinii = {
  naglowek: "Opinie po naszych zleceniach",
  duza: opinia("Wojtek", "Katowice"),
  male: [opinia("Kasia", "Warszawa"), opinia("Alicja", "Piotrków Trybunalski")],
  tlo: "czern",
  uklad: "szeroki",
};

export const wiecej: TrescUslugi = {
  naglowek: "Sprzątanie mieszkań zaniedbanych i zagraconych",
  tlo: "mieta",
  uklad: "obok",
  czesci: [
    [
      "Zagracone mieszkanie po zmarłym",
      "Po śmierci bliskiej osoby rodzina często pierwszy raz widzi, ile rzeczy zostało. Możemy zacząć od jednego pokoju i odkładać wszystko, co wygląda na ważne. Jeśli ktoś zmarł w tym mieszkaniu, powiedz o tym na początku.",
    ],
    [
      "Zaniedbane mieszkanie po lokatorze",
      "Najemca zostawił śmieci, stare meble i brud? Wynosimy wszystko, myjemy kuchnię, łazienkę i podłogi. Zanim zadzwonisz, upewnij się, że umowa najmu się skończyła, a rzeczy w środku nie są już jego.",
    ],
    [
      "Zapach w zaniedbanych pomieszczeniach",
      "Zwykle pochodzi z zepsutego jedzenia, odchodów zwierząt i wilgotnych tkanin, więc w większej części znika razem z nimi. Potem myjemy ściany i podłogi, a gdy były tam odchody, robimy też [dezynfekcję](/dezynfekcja).",
    ],
    [
      "Pełna piwnica, balkon i garaż",
      "Zbieranie często wychodzi poza mieszkanie. Te miejsca też opróżniamy, a [stare meble wywozimy](/wywoz-odpadow). Policz je od razu, bo od nich zależy, ile czasu potrzebujemy.",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Sprzątanie po zbieraczach w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  uklad: "wiersze",
  teksty: [
    "Lokale opróżniamy tu także na podstawie umowy. Dojeżdżamy do Zabrza, Rybnika i Pyskowic.",
    "W bloku bez windy powiedz od razu, które to piętro. Sprzątamy też w Sosnowcu, Mysłowicach i Tychach.",
    "Mieszkanie w kamienicy ma często wysokie pokoje i pełny strych. Przyjeżdżamy też do Oleśnicy, Siechnic i Trzebnicy.",
    "Po latach zbierania pełna bywa też szopa i poddasze. Jeździmy do Kościeliska, Poronina i Czarnego Dunajca.",
  ],
  dalej: "Zagracone mieszkanie jest gdzie indziej? Zapytaj, dojeżdżamy [w różne części Polski](/cala-polska).",
};
