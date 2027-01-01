import { opinia, type TrescMiast, type TrescOpinii, type TrescPrac } from "../CzesciGrup";

export const opiniaNaStart = opinia("Kasia", "Warszawa");

export const opinie: TrescOpinii = {
  naglowek: "Opinie po sprzątaniu w Katowicach",
  tlo: "czern",
  uklad: "obok",
  duza: opinia("Wojtek", "Katowice"),
  male: [opinia("Agnieszka", "Katowice")],
};

export const prace: TrescPrac = {
  naglowek: "Jak sprzątamy po zmarłych",
  wstep: "Pracujemy dyskretnie i z szacunkiem dla rodziny.",
  tlo: "jasne",
  uklad: "wiersze",
  prace: [
    { nazwa: "Sprzątanie po zgonach", opis: "Myjemy podłogę, ściany i meble. To, czego nie da się doczyścić, pakujemy i wynosimy." },
    { nazwa: "Sprzątanie po samobójstwach", opis: "Nie musisz niczego tłumaczyć ani być przy sprzątaniu. Bezpłatny numer wsparcia: [800 70 2222](tel:800702222)." },
    { nazwa: "Czyszczenie mieszkań po zgonach", opis: "Usuwamy krew i inne zanieczyszczenia biologiczne, także spod mebli i listew." },
    { nazwa: "Dezynfekcja pomieszczeń po zgonach", opis: "Umyte powierzchnie dezynfekujemy, żeby można było znowu bezpiecznie korzystać z mieszkania.", slug: "dezynfekcja" },
    { nazwa: "Usuwanie zapachów po zgonach", opis: "Zapach po zmarłym usuwamy na końcu, między innymi ozonowaniem.", slug: "ozonowanie-i-dezodoryzacja" },
    { nazwa: "Opróżnianie mieszkań po zgonach", opis: "Opróżniamy mieszkanie po zmarłym, także piwnicę i garaż, a [stare meble wywozimy](/wywoz-odpadow).", slug: "oproznianie-mieszkan-i-pustostanow" },
  ],
};

export const miasta: TrescMiast = {
  naglowek: "Sprzątanie po zgonie w Gliwicach, Katowicach, Wrocławiu i Zakopanem",
  tlo: "jasne",
  teksty: [
    "Sprzątamy w blokach i domach, w mieście i w okolicy.",
    "Dezynfekowaliśmy tu po zgonach mieszkania komunalne.",
    "Mieszkasz daleko? Ustalimy przez telefon, kto nas wpuści.",
    "Sprzątamy w domach, pensjonatach i mieszkaniach na wynajem.",
  ],
  dalej: "Przyjeżdżamy też do [innych części Polski](/cala-polska).",
};
