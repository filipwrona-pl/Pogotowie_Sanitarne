import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { sytuacje } from "@/lib/dane";
import zgon from "@/zdjecia/dezynfekcja-korytarza-opryskiwacz.jpg";
import zalanie from "@/zdjecia/osuszacz-w-piwnicy.jpg";
import pozar from "@/zdjecia/sprzet-na-zleceniu.jpg";

// Bento z czterema głównymi usługami (po zgonie, po zalaniu,
// po pożarze, z ubezpieczenia). Pozostałe sytuacje są w pasku pod spodem.
const glowne: Record<string, { usluga: string; opis: string; zdjecie: StaticImageData; kadr: string; sizes: string; miejsce: string }> = {
  zgon: {
    usluga: "Sprzątanie po\u00a0zgonie",
    opis: "Sprzątamy i\u00a0dezynfekujemy pomieszczenie, a\u00a0potem usuwamy zapach.",
    zdjecie: zgon,
    kadr: "object-[50%_38%]",
    sizes: "(min-width: 1280px) 616px, (min-width: 1024px) 50vw, 100vw",
    miejsce: "col-span-2 min-h-[300px] lg:row-span-2",
  },
  woda: {
    usluga: "Sprzątanie po\u00a0zalaniu",
    opis: "Usuwamy wodę i\u00a0osuszamy ściany.",
    zdjecie: zalanie,
    kadr: "object-center",
    sizes: "(min-width: 1280px) 304px, (min-width: 1024px) 25vw, 50vw",
    miejsce: "min-h-[230px] lg:min-h-[270px]",
  },
  ogien: {
    usluga: "Sprzątanie po\u00a0pożarze",
    opis: "Sprzątamy sadzę i\u00a0usuwamy zapach spalenizny.",
    zdjecie: pozar,
    kadr: "object-center",
    sizes: "(min-width: 1280px) 304px, (min-width: 1024px) 25vw, 50vw",
    miejsce: "min-h-[230px] lg:min-h-[270px]",
  },
};

const pozostale: Record<string, string> = {
  owad: "Dezynsekcja i deratyzacja",
  ptak: "Siatki i kolce",
  pudlo: "Opróżnianie mieszkań",
};

const opoznienie = (i: number) => ({ animationDelay: `${740 + i * 50}ms` });

const KAFEL =
  "group relative flex h-full flex-col justify-end overflow-hidden rounded-xl p-4 sm:p-5";
const TYTUL =
  "block font-display leading-[1.12] font-extrabold tracking-tight text-balance text-white";
const USLUGA = "font-sans leading-snug font-semibold tracking-normal text-white";

function Strzalka({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-10 shrink-0 place-items-center rounded-full border text-white transition-[background-color,border-color] duration-500 ease-[var(--ease-miekki)] group-hover:border-zielony group-hover:bg-zielony ${className}`}
    >
      <ArrowUpRight className="size-5 transition-transform duration-500 ease-[var(--ease-miekki)] group-hover:rotate-45" />
    </span>
  );
}

export function BentoSytuacji() {
  return (
    <>
      <ul className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">
        {sytuacje
          .filter((s) => s.glowna)
          .map((s, i) => {
            const g = glowne[s.ikona];
            const duzy = s.ikona === "zgon";
            return (
              <li key={s.slug} className={`animate-opadanie ${g.miejsce}`} style={opoznienie(i)}>
                <Link href={`/${s.slug}`} className={KAFEL}>
                  <Image
                    src={g.zdjecie}
                    alt=""
                    fill
                    sizes={g.sizes}
                    placeholder="blur"
                    className={`object-cover transition-transform duration-700 ease-[var(--ease-miekki)] group-hover:scale-[1.03] ${g.kadr}`}
                  />
                  {/* przyciemnienie tylko pod napisem */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 bg-linear-to-t from-czern/85 via-czern/70 to-transparent ${duzy ? "h-3/4" : "h-full sm:h-4/5"}`}
                  />
                  <Strzalka className="absolute top-4 right-4 border-white/40 bg-czern/60" />
                  <div className="relative">
                    <span className={`${TYTUL} ${duzy ? "text-[28px] lg:text-[36px]" : "text-[19px] sm:text-[22px]"}`}>
                      {s.tytul}
                    </span>
                    <h3 className={`mt-2 ${USLUGA} ${duzy ? "text-base lg:text-lg" : "text-sm sm:text-base"}`}>
                      {g.usluga}
                    </h3>
                    <span className={`mt-1 block text-white/85 ${duzy ? "max-w-[420px] text-base" : "text-sm"}`}>
                      {g.opis}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        <li className="col-span-2 animate-opadanie lg:min-h-[170px]" style={opoznienie(3)}>
          <Link
            href="/sprzatanie-z-ubezpieczenia"
            className={`${KAFEL} bg-zielony-ciemny transition-colors duration-500 hover:bg-[#005a25]`}
          >
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className={`${TYTUL} text-[24px] lg:text-[28px]`}>Masz ubezpieczenie?</span>
                <h3 className={`mt-2 ${USLUGA} text-base`}>
                  Sprzątanie z&nbsp;ubezpieczenia po&nbsp;zgonie, zalaniu i&nbsp;pożarze
                </h3>
                <span className="mt-1 block text-base text-white/85">
                  Zadzwoń, a&nbsp;ustalimy, czego potrzebuje Twój ubezpieczyciel.
                </span>
              </div>
              <Strzalka className="border-white/40" />
            </div>
          </Link>
        </li>
      </ul>

      <ul className="mt-2 grid animate-opadanie lg:mt-4 lg:grid-cols-3 lg:gap-3" style={opoznienie(5)}>
        {sytuacje
          .filter((s) => !s.glowna)
          .map((s) => (
            <li key={s.slug} className="border-b border-linia-czarna last:border-b-0 lg:border-b-0">
              <Link
                href={`/${s.slug}`}
                className="group flex min-h-16 items-center justify-between gap-4 rounded-lg px-1 py-2 lg:px-4 lg:transition-colors lg:duration-500 lg:hover:bg-white/[0.07]"
              >
                <span>
                  <span className="block font-semibold text-white">{s.tytul}</span>
                  <span className="block text-sm text-na-czarnym">{pozostale[s.ikona]}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 shrink-0 text-na-czarnym transition-[transform,color] duration-500 ease-[var(--ease-miekki)] group-hover:rotate-45 group-hover:text-white"
                />
              </Link>
            </li>
          ))}
      </ul>
    </>
  );
}
