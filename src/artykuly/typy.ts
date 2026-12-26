import type { StaticImageData } from "next/image";
import type { Pytanie } from "@/lib/dane";

// W tekstach działają **pogrubienia** i [linki](/adres).
export type Blok =
  | { typ: "tekst"; tekst: string }
  | { typ: "lista"; punkty: string[] }
  | { typ: "tabela"; kolumny: string[]; wiersze: string[][] }
  | { typ: "karty"; karty: { tytul: string; tekst: string }[] }
  | { typ: "zdjecie"; zdjecie: StaticImageData; alt: string; podpis: string };

// kiedy: moment na osi czasu, tylko w układzie z osią.
export type Rozdzial = { id: string; tytul: string; kiedy?: string; bloki: Blok[] };

export type Artykul = {
  slug: string;
  tytul: string;
  tytulGoogle: string;
  opisGoogle: string;
  wstep: string;
  skrot: string;
  temat: string; // nazwa filtra na liście
  // lokalnie: jedno zdanie o usługach i miastach, w każdym artykule inne.
  usluga: { nazwa: string; slug: string; opis: string; lokalnie: string };
  sytuacja?: string; // sprawa zaznaczona od razu w formularzu, tytuł z listy sytuacje w dane.ts
  podTelefonem: string; // w jakiej sprawie dzwonić, godziny dopisują się same
  nastepny: string; // slug artykułu, który najlepiej pasuje do czytelnika
  data: string; // RRRR-MM-DD
  zdjecie: StaticImageData;
  alt: string;
  kadr?: string;
  uklad?: "os-czasu" | "poziom-wody" | "sadza" | "karta-szkody"; // bez tego pola zwykły układ ze spisem treści
  rozdzialy: Rozdzial[];
  tytulPytan: string;
  pytania: Pytanie[]; // własne, nie powtarzają się na innych stronach
};
