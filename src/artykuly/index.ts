import { mieszkaniePoPozarze } from "./mieszkanie-po-pozarze";
import { smiercWMieszkaniu } from "./smierc-w-mieszkaniu";
import type { Artykul } from "./typy";
import { ubezpieczenieMieszkania } from "./ubezpieczenie-mieszkania";
import { zalaneMieszkanie } from "./zalane-mieszkanie";

// Nowy artykuł: osobny plik w tym folderze i wpis tutaj. Lista, mapa strony i podstrona powstają same.
export const artykuly: Artykul[] = [
  smiercWMieszkaniu,
  zalaneMieszkanie,
  mieszkaniePoPozarze,
  ubezpieczenieMieszkania,
].sort((a, b) => b.data.localeCompare(a.data));

export const dataSlownie = (data: string) =>
  new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(data),
  );
