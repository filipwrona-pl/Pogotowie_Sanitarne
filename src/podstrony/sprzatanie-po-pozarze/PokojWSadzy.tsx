import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import type { CSSProperties, ReactNode } from "react";
import { bezSierot } from "@/lib/tekst";
import { ScieranieSadzy } from "./ScieranieSadzy";
import styl from "./style.module.css";

type Punkt = [number, number];
type Miejsce = { id: string; nazwa: string; opis: string; etykieta: string; szeroki: Punkt; waski: Punkt };

// Położenie w ułamkach szerokości i wysokości rysunku.
const MIEJSCA: Miejsce[] = [
  {
    id: "gora",
    nazwa: "Na górze ściany",
    opis: "Gorący dym idzie do sufitu, więc pod nim sadzy jest zwykle najwięcej.",
    etykieta: "góra ściany",
    szeroki: [0.434, 0.14],
    waski: [0.2, 0.125],
  },
  {
    id: "kratka",
    nazwa: "W kratce wentylacyjnej",
    opis: "Sadza zostaje na żeberkach i w środku. Potem stamtąd wraca zapach.",
    etykieta: "kratka",
    szeroki: [0.66, 0.165],
    waski: [0.818, 0.158],
  },
  {
    id: "szafka",
    nazwa: "Za meblami",
    opis: "Dym wchodzi w każdą szparę. Odsuwamy szafki i czyścimy ścianę za nimi.",
    etykieta: "za szafką",
    szeroki: [0.868, 0.6],
    waski: [0.585, 0.605],
  },
];

export function PokojWSadzy({ pokoj }: { pokoj: ReactNode }) {
  return (
    <>
      <div className="wrap">
        <ScieranieSadzy>
          <div role="img" aria-label="Rysunek pokoju z oknem, stołem, lampą i szafką">
            {pokoj}
          </div>
          {MIEJSCA.map((m) => (
            <span
              key={m.id}
              aria-hidden="true"
              data-miejsce=""
              className={styl.znacznik}
              style={
                {
                  "--xs": `${m.waski[0] * 100}%`,
                  "--ys": `${m.waski[1] * 100}%`,
                  "--x": `${m.szeroki[0] * 100}%`,
                  "--y": `${m.szeroki[1] * 100}%`,
                } as CSSProperties
              }
            >
              <span className={styl.etykieta}>{m.etykieta}</span>
            </span>
          ))}
          <div data-gabka="" aria-hidden="true" className={styl.gabka}>
            <svg viewBox="0 0 76 50" fill="none">
              <rect x="1.5" y="1.5" width="73" height="47" rx="11" fill="#f0f1ec" stroke="#004d20" strokeWidth="2" />
              <path d="M17 16h.1M31 12h.1M46 18h.1M60 13h.1M23 29h.1M38 32h.1M54 30h.1M64 38h.1M14 38h.1M46 40h.1" stroke="#004d20" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>
        </ScieranieSadzy>
      </div>

      <div className="wrap grid gap-x-16 gap-y-6 pt-10 pb-10 sm:pb-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-16 lg:pb-20">
        <h2 id="miejsca-h2" className="naglowek-sekcji">
          {bezSierot("Gdzie osiada sadza po pożarze?")}
        </h2>
        <JednoOtwarte start="0" tag="ul" className="zwijane divide-y divide-linia-czarna">
          {MIEJSCA.map((m, i) => (
            <li key={m.id} className="py-5 first:pt-0 last:pb-0 lg:first:pt-2">
              <Zwijany nr={i} tytul={bezSierot(m.nazwa)} className="text-[22px] leading-tight">
                <p className="mt-1.5 max-w-[560px] text-na-czarnym sm:text-lg">{bezSierot(m.opis)}</p>
              </Zwijany>
            </li>
          ))}
        </JednoOtwarte>
      </div>
    </>
  );
}
