import Image from "@/components/Zdjecie";
import { naMiejsce } from "@/lib/naKadr";
import { ArrowRight, ChevronDown } from "lucide-react";
import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { grupyUslug } from "@/lib/dane";
import { naStart } from "@/lib/wybor";

// „Sprzątanie po zgonie” → ["Sprzątanie po ", "zgonie"]; „i” trzyma się następnego słowa
function podzielNazwe(nazwa: string): [string, string] {
  const tekst = nazwa.replace(/ (i|z|po) /g, " $1\u00a0");
  const miejsce = tekst.lastIndexOf(" ") + 1;
  return [tekst.slice(0, miejsce), tekst.slice(miejsce)];
}

const START = "wiersz:0 grupa:0";
const wybor = naStart(START);

// Wiersze usług. Na komputerze jeden wiersz jest zawsze aktywny (białe tło i zdjęcie w środku):
// na start pierwszy, potem ostatnio wskazany kursorem albo klawiaturą. Na tablecie zdjęcia widać
// zawsze. Na telefonie grupy są rozwijane, otwarta najwyżej jedna, na start pierwsza. Style aktywnego wiersza: .wiersz-uslug w globals.css.
// Bez efektów przy przewijaniu, bo tuż wyżej są przypięte Realizacje.
export function WierszeUslug() {
  return (
    <JednoOtwarte start={START} className="mt-8 border-b border-linia-2 lg:mt-12">
      {grupyUslug.map((g, i) => (
        <div
          key={g.nazwa}
          data-pojaw
          data-wybor={`wiersz:${i}`}
          data-najechanie="fokus"
          {...wybor.dla(`wiersz:${i}`)}
          className="wiersz-uslug relative isolate border-t border-linia-2 py-3 md:grid md:py-7 md:grid-cols-[minmax(0,1fr)_200px] md:gap-x-8 md:gap-y-4 xl:grid-cols-[320px_minmax(0,1fr)_576px] xl:gap-x-7 lg:py-8 xl:py-7"
        >
          {/* Białe tło wskazanego wiersza, trochę szersze niż treść */}
          <span
            aria-hidden="true"
            className="absolute -inset-x-6 -inset-y-px wiersz-tlo -z-10 hidden rounded-xl bg-karta opacity-0 transition-opacity duration-300 lg:block"
          />

          <div className="relative flex items-center gap-4 md:contents">
            <div className="wiersz-zdjecie relative size-[72px] shrink-0 overflow-hidden rounded-xl bg-tlo-2 md:col-start-2 md:row-span-2 md:row-start-1 md:size-auto md:aspect-[4/3] md:self-start xl:col-start-2 xl:row-span-1 xl:-my-1.5 xl:aspect-auto xl:h-32">
              {g.naTelefonie && (
                <Image
                  src={g.naTelefonie.zdjecie}
                  alt={g.naTelefonie.alt}
                  fill
                  sizes={`${naMiejsce(g.naTelefonie.zdjecie, 72, 72)}px`}
                  className="object-cover md:hidden"
                  placeholder="blur"
                />
              )}
              <Image
                src={g.zdjecie}
                alt={g.alt}
                fill
                sizes={`(min-width: 1280px) ${naMiejsce(g.zdjecie, 224, 128)}px, (min-width: 768px) ${naMiejsce(g.zdjecie, 200, 150)}px, ${naMiejsce(g.zdjecie, 72, 72)}px`}
                className={`object-cover ${g.naTelefonie ? "max-md:hidden" : ""}`}
                placeholder="blur"
              />
            </div>

            <div className="wiersz-nazwa min-w-0 flex-1 transition-transform duration-500 ease-[var(--ease-miekki)] md:col-start-1 md:row-start-1">
              <h3 className="text-[18px] leading-[1.2] md:text-[22px] md:leading-[1.15] text-balance text-zielony-ciemny lg:text-[28px]">
                {g.nazwa}
              </h3>
              <p className="mt-1 text-[16px] text-tekst-2 md:mt-1.5 md:text-[16px]">
                {g.krotko}
              </p>
            </div>
            <ChevronDown
              aria-hidden="true"
              {...wybor.dla(`grupa:${i}`)}
              className="size-5 shrink-0 text-zielony-ciemny transition-transform duration-300 ease-[var(--ease-miekki)] md:hidden data-jest:rotate-180"
            />
            <button
              type="button"
              {...wybor.opcja(`grupa:${i}`, "aria-expanded")}
              data-odznacz=""
              aria-controls={`uslugi-grupa-${i}`}
              aria-label={g.nazwa}
              className="absolute inset-0 rounded-xl md:hidden"
            />
          </div>

          {/* Siatka: zawsze najpierw lewa kolumna (do 3 usług), potem prawa */}
          <div
            id={`uslugi-grupa-${i}`}
            {...wybor.dla(`grupa:${i}`)}
            className="grid grid-rows-[0fr] transition-[grid-template-rows,visibility] duration-300 ease-[var(--ease-miekki)] motion-reduce:transition-none md:contents data-jest:grid-rows-[1fr] max-md:not-data-jest:invisible"
          >
            <div className="overflow-hidden md:contents">
              <ul className="pt-2 md:pt-0 md:col-start-1 md:row-start-2 md:grid md:grid-flow-col md:grid-cols-2 md:content-start md:grid-rows-[repeat(3,auto)] md:gap-x-6 xl:col-start-3 xl:row-start-1 xl:-my-2 xl:grid-cols-[300px_252px]">
                {g.uslugi.map((u) => {
                  const [poczatek, ostatnie] = podzielNazwe(u.nazwa);
                  return (
                    <li key={u.slug}>
                      <a
                        href={`/${u.slug}`}
                        className="group flex min-h-11 items-center py-2 text-[16px] leading-snug lg:whitespace-nowrap xl:text-[16px] font-semibold transition-colors duration-300 hover:text-zielony-ciemny"
                      >
                        {/* Strzałka sklejona z ostatnim słowem, żeby nigdy nie spadła sama do nowej linii */}
                        <span>
                          <span className="podkreslenie">{poczatek}</span>
                          <span className="whitespace-nowrap">
                            <span className="podkreslenie">{ostatnie}</span>
                            <ArrowRight
                              aria-hidden="true"
                              className="strzalka ml-2 inline-block size-4 align-[-2px] text-zielony-ciemny"
                            />
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </JednoOtwarte>
  );
}
