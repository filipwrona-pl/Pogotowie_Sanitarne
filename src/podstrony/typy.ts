import type { Pytanie } from "@/lib/dane";

// Dane podstrony usługi potrzebne Google i wspólnym częściom strony. Resztę treści trzyma jej własny komponent.
export type Podstrona = {
  slug: string;
  nazwa: string; // nazwa usługi w okruszkach i danych strukturalnych
  tytul: string; // do ok. 60 znaków
  opis: string; // do ok. 155 znaków, z numerem telefonu
  h1: string;
  hasla: string[]; // rodzaje prac, serviceType w danych strukturalnych
  sytuacja?: string; // sprawa zaznaczona od razu w formularzu, tytuł z listy sytuacje w lib/dane.ts
  pytania: { naglowek: string; lista: Pytanie[] };
};
