import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Ewa", "Chorzów");

export const opinie: TrescOpinii = {
  naglowek: "Opinie o naszych pracownikach",
  duza: opinia("Agnieszka", "Katowice"),
  male: [opinia("Józek", "Katowice"), opinia("Wojtek", "Katowice")],
  tlo: "mieta",
  uklad: "szeroki",
};

export const wiecej: TrescUslugi = {
  naglowek: "Mycie okien z zewnątrz w bloku, biurze i sklepie",
  tlo: "mieta",
  uklad: "obok",
  czesci: [
    [
      "Okna na klatce schodowej",
      "Wysokie przeszklenia między piętrami zbierają kurz z ulicy i z remontów. Przy kilku klatkach w jednym bloku podaj liczbę wejść i pięter, a umyjemy je po kolei.",
    ],
    [
      "Mycie witryn i przeszkleń",
      "Myjemy szybę, ramę i parapet od ulicy. Powiedz, o której otwierasz sklep, a wybierzemy porę, w której nie będziemy stać klientom w drzwiach.",
    ],
    [
      "Mycie okien z podnośnika",
      "Kosz podjeżdża do samej szyby, więc dosięgamy też ramy i narożników. Poproś wcześniej o przestawienie aut, które stoją pod ścianą.",
    ],
    [
      "Okna po remoncie elewacji",
      "Na szybach zostają krople farby, kleju i tynku. Nie zdrapuj ich nożem. Powiedz, czym pracowała ekipa, a dobierzemy sposób, który nie porysuje szkła.",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Mycie okien z zewnątrz w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  uklad: "kolumny",
  teksty: [
    "Myjemy przeszklenia klatek, biur i sklepów, także w Zabrzu, Tarnowskich Górach i Rudzie Śląskiej.",
    "Przy ruchliwej ulicy trzeba zająć kawałek chodnika, więc podaj dokładny adres. Jeździmy też do Tychów i Sosnowca.",
    "Szklaną ścianę biurowca najpierw oglądamy na zdjęciach, potem planujemy dojazd. Przyjeżdżamy też do Siechnic i Długołęki.",
    "W pensjonacie umyjemy przed sezonem duże okna z widokiem na góry. Dojeżdżamy też do Białki Tatrzańskiej i Rabki-Zdroju.",
  ],
  dalej: "Okna są w innym mieście? Zadzwoń i podaj adres, bierzemy też zlecenia [z dalszych miejsc](/cala-polska).",
};
