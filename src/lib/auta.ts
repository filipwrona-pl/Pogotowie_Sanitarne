import type { StaticImageData } from "next/image";
import autoBus from "@/zdjecia/auto-bus-firmowy.jpg";
import autoDostawcze from "@/zdjecia/auto-dostawcze.jpg";
import autoPodnosnik from "@/zdjecia/auto-podnosnik.jpg";
import autoBiale from "@/zdjecia/auto-biale.jpg";
import autoWywrotka from "@/zdjecia/auto-wywrotka.jpg";

// Na kartach auta firmy, a nie zlecenia: zdjęcie nie udaje, że zrobiono je w danym mieście.
export const auta: Record<string, { zdjecie: StaticImageData; kadr: string }> = {
  gliwice: { zdjecie: autoBus, kadr: "50% 45%" },
  katowice: { zdjecie: autoDostawcze, kadr: "50% 50%" },
  wroclaw: { zdjecie: autoBiale, kadr: "50% 50%" },
  zakopane: { zdjecie: autoPodnosnik, kadr: "50% 60%" },
  "cala-polska": { zdjecie: autoWywrotka, kadr: "50% 32%" },
};
