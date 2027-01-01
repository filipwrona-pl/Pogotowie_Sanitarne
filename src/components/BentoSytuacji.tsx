import Image from "@/components/Zdjecie";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { sytuacje } from "@/lib/dane";
import zgon from "@/zdjecia/pracownik-za-tasma.jpg";
import zalanie from "@/zdjecia/pracownik-przy-zaluzjach.jpg";
import pozar from "@/zdjecia/dezynfekcja-mieszkania.jpg";

// Bento z głównymi usługami (po zgonie, po zalaniu, po pożarze). Pozostałe usługi są tylko w sekcji Usługi.
const glowne: Record<string, { usluga: string; opis: string; zdjecie: StaticImageData; kadr: string; sizes: string; miejsce: string }> = {
  zgon: {
    usluga: "Sprzątanie po\u00a0zgonach",
    opis: "Zaczynamy od pokoju, w\u00a0którym leżała zmarła osoba.",
    zdjecie: zgon,
    kadr: "object-[62%_50%]",
    sizes: "(min-width: 1024px) 900px, (min-width: 768px) 92vw, 460px",
    miejsce: "col-span-2 min-h-[300px] lg:min-h-[452px]",
  },
  woda: {
    usluga: "Sprzątanie po\u00a0zalaniach",
    opis: "Zbieramy też szlam po\u00a0wybiciu kanalizacji.",
    zdjecie: zalanie,
    kadr: "object-[71%_50%] sm:object-[58%_50%]",
    sizes: "(min-width: 1024px) 690px, (min-width: 768px) 48vw, 470px",
    miejsce: "min-h-[290px] sm:min-h-[230px] lg:min-h-[452px]",
  },
  ogien: {
    usluga: "Sprzątanie po\u00a0pożarach",
    opis: "Sprzątamy też pokoje, do\u00a0których doszedł tylko dym.",
    zdjecie: pozar,
    kadr: "object-[36%_50%] sm:object-[24%_50%]",
    sizes: "(min-width: 1024px) 680px, (min-width: 768px) 45vw, 440px",
    miejsce: "min-h-[290px] sm:min-h-[230px] lg:min-h-[452px]",
  },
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
      className={`grid size-10 shrink-0 place-items-center rounded-full border text-white transition-[background-color,border-color] duration-500 ease-[var(--ease-miekki)] group-hover:border-zielony-ciemny group-hover:bg-zielony-ciemny ${className}`}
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
                    quality={70}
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
                    <span className={`${TYTUL} ${duzy ? "text-[28px] lg:text-[36px]" : "text-[18px] sm:text-[22px]"}`}>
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
      </ul>
    </>
  );
}
