import type { Artykul } from "@/artykuly/typy";
import { Zakonczenie } from "./artykuly/Czesci";
import { OsCzasu } from "./artykuly/OsCzasu";
import { PoziomWody } from "./artykuly/PoziomWody";
import { Sadza } from "./artykuly/Sadza";
import { Szkoda } from "./artykuly/Szkoda";
import { Zwykly } from "./artykuly/Zwykly";

const uklady = {
  "os-czasu": OsCzasu,
  "poziom-wody": PoziomWody,
  sadza: Sadza,
  szkoda: Szkoda,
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
