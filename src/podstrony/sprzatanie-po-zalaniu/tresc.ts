import { opinia, type TrescMiast, type TrescOpinii, type TrescUslugi } from "../CzesciGrup";

export const opiniaNaStart = opinia("Agnieszka", "Katowice");

export const opinie: TrescOpinii = {
  naglowek: "Tak oceniają nas klienci",
  duza: opinia("Wojtek", "Katowice"),
  male: [opinia("Kasia", "Warszawa"), opinia("Józek", "Katowice")],
  tlo: "jasne",
  uklad: "szeroki",
  bezDolu: true,
};

export const wiecej: TrescUslugi = {
  naglowek: "Zalana piwnica, garaż albo całe mieszkanie",
  tlo: "jasne",
  uklad: "wiersze",
  czesci: [
    [
      "Sprzątanie zalanej piwnicy",
      "W piwnicy woda stoi najdłużej, bo nie ma dokąd odpłynąć. Zbieramy ją razem ze szlamem, wynosimy mokre kartony i regały, a potem szorujemy posadzkę i ściany. Całą piwnicę w bloku zgłasza zarządca, pojedynczą komórkę może zgłosić jej właściciel.",
    ],
    [
      "Sprzątanie po wybiciu kanalizacji",
      "Po ściekach, fekaliach albo wylanym szambie zwykłe mycie nie wystarczy. Najpierw usuwamy nieczystości, potem myjemy i dezynfekujemy wszystko, czego dotknęły. Dzieci i zwierzęta trzymaj z dala od tych pomieszczeń, aż skończymy.",
    ],
    [
      "Dezynfekcja po zalaniu",
      "Brudna woda zostawia bakterie w fugach, pod listwami i za szafkami. Dlatego [dezynfekcja](/dezynfekcja) obejmuje podłogę, dół ścian i meble, które zostają w środku.",
    ],
    [
      "Muł po ulewie i powodzi",
      "W garażach i na parterach zostaje błoto. Gdy wyschnie, twardnieje i trudniej je zebrać, więc zadzwoń, jak tylko woda opadnie. Zabieramy też zniszczone meble i sprzęty.",
    ],
    [
      "Zapach wilgoci po zalaniu",
      "Jeśli po kilku dniach nadal czuć stęchliznę, woda została pod panelami albo za meblami. Trzeba je odsunąć lub zdjąć, żeby to miejsce wyschło. [Ozonowanie](/ozonowanie-i-dezodoryzacja) pomaga dopiero wtedy.",
    ],
    [
      "Zalanie od sąsiada",
      "Zrób zdjęcia, zanim cokolwiek posprzątasz. Szkodę możesz zgłosić ze swojej polisy albo z OC sąsiada, a co dalej, opisujemy przy [sprzątaniu z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
    ],
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Sprzątanie po zalaniu w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  uklad: "kolumny",
  bezGory: true,
  teksty: [
    "Piwnice, garaże i mieszkania po zalaniu sprzątamy też w Zabrzu, Pyskowicach i Mikołowie.",
    "W budynkach komunalnych dezynfekowaliśmy tu pomieszczenia zalane nieczystościami. Przyjeżdżamy też do Mysłowic, Jaworzna i Dąbrowy Górniczej.",
    "Z wynajmowanego mieszkania może zadzwonić najemca albo właściciel. Dojeżdżamy też do Siechnic, Trzebnicy i Kątów Wrocławskich.",
    "Rura pękła, gdy nikogo nie było w domu? Zadzwoń także z Bukowiny Tatrzańskiej, Białego Dunajca i Rabki-Zdroju.",
  ],
  dalej: "Zalało Cię w innym mieście? Zobacz, jak pracujemy [w całej Polsce](/cala-polska).",
};
