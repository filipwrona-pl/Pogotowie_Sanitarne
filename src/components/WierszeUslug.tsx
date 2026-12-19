"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { grupyUslug } from "@/lib/dane";

// „Sprzątanie po zgonie” → ["Sprzątanie po ", "zgonie"]; „i” trzyma się następnego słowa
function podzielNazwe(nazwa: string): [string, string] {
  const tekst = nazwa.replace(/ (i|z|po) /g, " $1\u00a0");
  const miejsce = tekst.lastIndexOf(" ") + 1;
  return [tekst.slice(0, miejsce), tekst.slice(miejsce)];
}

// Wiersze usług. Na komputerze jeden wiersz jest zawsze aktywny (białe tło i zdjęcie w środku):
// na start pierwszy, potem ostatnio wskazany kursorem albo klawiaturą. Na tablecie i telefonie
// zdjęcia widać zawsze. Style aktywnego wiersza: .wiersz-uslug w globals.css.
// Bez efektów przy przewijaniu, bo tuż wyżej są przypięte Realizacje.
export function WierszeUslug() {
  const [aktywny, setAktywny] = useState(0);

  return (
    <div className="mt-8 border-b border-linia-2 lg:mt-12">
      {grupyUslug.map((g, i) => (
        <div
          key={g.nazwa}
          data-pojaw
          data-aktywny={i === aktywny}
          onMouseEnter={() => setAktywny(i)}
          onFocus={() => setAktywny(i)}
          className="wiersz-uslug relative isolate border-t border-linia-2 py-7 md:grid md:grid-cols-[minmax(0,1fr)_200px] md:gap-x-8 md:gap-y-4 xl:grid-cols-[320px_minmax(0,1fr)_576px] xl:gap-x-7 lg:py-8 xl:py-7"
        >
          {/* Białe tło wskazanego wiersza, trochę szersze niż treść */}
          <span
            aria-hidden="true"
            className="absolute -inset-x-6 -inset-y-px wiersz-tlo -z-10 hidden rounded-xl bg-karta opacity-0 transition-opacity duration-300 lg:block"
          />

          <div className="wiersz-zdjecie relative mb-5 aspect-[2/1] overflow-hidden rounded-xl bg-tlo-2 md:col-start-2 md:row-span-2 md:row-start-1 md:mb-0 md:aspect-[4/3] md:self-start xl:col-start-2 xl:row-span-1 xl:-my-1.5 xl:aspect-auto xl:h-32">
            <Image
              src={g.zdjecie}
              alt={g.alt}
              fill
              sizes="(min-width: 1280px) 224px, (min-width: 768px) 200px, 100vw"
              className="object-cover"
              placeholder="blur"
            />
          </div>

          <div className="wiersz-nazwa transition-transform duration-500 ease-[var(--ease-miekki)] md:col-start-1 md:row-start-1">
            <h3 className="text-[24px] leading-[1.15] text-balance text-zielony-ciemny lg:text-[26px]">
              {g.nazwa}
            </h3>
            <p className="mt-1.5 text-[16px] text-tekst-2">{g.krotko}</p>
          </div>

          {/* Siatka: zawsze najpierw lewa kolumna (do 3 usług), potem prawa */}
          <ul className="mt-3 md:col-start-1 md:row-start-2 md:mt-0 md:grid md:grid-flow-col md:grid-cols-2 md:content-start md:grid-rows-[repeat(3,auto)] md:gap-x-6 xl:col-start-3 xl:row-start-1 xl:-my-2 xl:grid-cols-[300px_252px]">
            {g.uslugi.map((u) => {
              const [poczatek, ostatnie] = podzielNazwe(u.nazwa);
              return (
                <li key={u.slug}>
                  <a
                    href={`/${u.slug}`}
                    className="group flex min-h-11 items-center py-2 text-[17px] leading-snug lg:whitespace-nowrap xl:text-[16px] font-semibold transition-colors duration-300 hover:text-zielony-ciemny"
                  >
                    {/* Strzałka sklejona z ostatnim słowem, żeby nigdy nie spadła sama do nowej linii */}
                    <span>
                      <span className="podkreslenie">{poczatek}</span>
                      <span className="whitespace-nowrap">
                        <span className="podkreslenie">{ostatnie}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="strzalka ml-2 inline-block size-4 align-[-2px] text-zielony"
                        />
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
