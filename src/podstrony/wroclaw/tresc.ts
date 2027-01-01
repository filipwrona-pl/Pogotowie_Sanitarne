export type Brzeg = {
  nazwa: string;
  grupy: { osiedla: string; tekst: string }[];
};

export const lewyBrzeg: Brzeg = {
  nazwa: "Lewy brzeg",
  grupy: [
    {
      osiedla: "Stare Miasto, Krzyki, Huby, Gajowice",
      tekst:
        "Sprzątamy [po zalaniu](/sprzatanie-po-zalaniu) mieszkania i piwnice. Rzeczy po lokatorach [wynosimy i wywozimy](/oproznianie-mieszkan-i-pustostanow).",
    },
    {
      osiedla: "Nowy Dwór, Gądów, Popowice, Gaj",
      tekst:
        "Sprzątamy mieszkania [po zgonie](/sprzatanie-po-zgonie). Zwalczamy też [pluskwy i karaluchy](/dezynsekcja).",
    },
    {
      osiedla: "Leśnica, Oporów, Ołtaszyn, Klecina",
      tekst: "Zwalczamy [myszy i szczury](/deratyzacja), sprzątamy też zalane garaże i kotłownie.",
    },
  ],
};

export const prawyBrzeg: Brzeg = {
  nazwa: "Prawy brzeg",
  grupy: [
    {
      osiedla: "Nadodrze, Ołbin, Kleczków, Plac Grunwaldzki",
      tekst:
        "Strychy, balkony i parapety zabezpieczamy [przed gołębiami](/zabezpieczenie-przed-ptactwem), a z elewacji i bram [zmywamy graffiti](/usuwanie-graffiti).",
    },
    {
      osiedla: "Różanka, Polanka, Psie Pole, Zakrzów",
      tekst:
        "[Po pożarze](/sprzatanie-po-pozarze) usuwamy sadzę także z sąsiednich mieszkań.",
    },
    {
      osiedla: "Biskupin, Sępolno, Karłowice, Pawłowice",
      tekst:
        "Opróżniamy i sprzątamy domy [po zbieraczach](/sprzatanie-po-zbieraczach). Wywozimy też [stare meble](/wywoz-odpadow).",
    },
  ],
};
