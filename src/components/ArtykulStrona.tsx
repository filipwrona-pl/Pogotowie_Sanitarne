import type { Artykul } from "@/artykuly/typy";
import { Zakonczenie } from "./artykuly/Czesci";
import { KartaSzkody } from "./artykuly/KartaSzkody";
import { OsCzasu } from "./artykuly/OsCzasu";
import { PoziomWody } from "./artykuly/PoziomWody";
import { Sadza } from "./artykuly/Sadza";
import { Zwykly } from "./artykuly/Zwykly";

const uklady = {
  "os-czasu": OsCzasu,
  "poziom-wody": PoziomWody,
  sadza: Sadza,
  "karta-szkody": KartaSzkody,
};

export function ArtykulStrona({ artykul: a }: { artykul: Artykul }) {
  const Uklad = a.uklad ? uklady[a.uklad] : Zwykly;
  return (
    <>
      <Uklad a={a} />
      <Zakonczenie a={a} />
    </>
  );
}
