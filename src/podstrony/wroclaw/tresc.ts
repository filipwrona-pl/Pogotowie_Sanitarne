export type Brzeg = {
  nazwa: string;
  grupy: { osiedla: string; tekst: string }[];
  dalej: string[];
};

export const lewyBrzeg: Brzeg = {
  nazwa: "Lewy brzeg",
  grupy: [
    {
      osiedla: "Stare Miasto, Krzyki, Huby, Gajowice",
      tekst:
        "Gdy pęknie rura w kamienicy, sprzątamy [po zalaniu](/sprzatanie-po-zalaniu) mieszkanie i piwnicę. Rzeczy po lokatorach [wynosimy i wywozimy](/oproznianie-mieszkan-i-pustostanow).",
    },
    {
      osiedla: "Nowy Dwór, Gądów, Popowice, Gaj",
      tekst:
        "W blokach sprzątamy mieszkania [po zgonie](/sprzatanie-po-zgonie) i usuwamy zapach, który czuć na klatce. Zwalczamy też [pluskwy i karaluchy](/dezynsekcja).",
    },
    {
      osiedla: "Leśnica, Oporów, Ołtaszyn, Klecina",
      tekst: "W domach z ogrodem zwalczamy [myszy i szczury](/deratyzacja), a po awarii sprzątamy zalane garaże i kotłownie.",
    },
  ],
  dalej: ["Oława", "Siechnice", "Kąty Wrocławskie", "Sobótka"],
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
        "Dym z jednego mieszkania wchodzi do sąsiednich. [Po pożarze](/sprzatanie-po-pozarze) usuwamy sadzę także tam, gdzie ognia nie było.",
    },
    {
      osiedla: "Biskupin, Sępolno, Karłowice, Pawłowice",
      tekst:
        "Opróżniamy i sprzątamy domy [po zbieraczach](/sprzatanie-po-zbieraczach). Masz polisę? Sprawdź, jak zacząć [sprzątanie z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
    },
  ],
  dalej: ["Oleśnica", "Trzebnica", "Długołęka", "Brzeg Dolny"],
};
