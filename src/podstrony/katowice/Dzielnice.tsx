import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import { bezSierot } from "@/lib/tekst";
import { czesci } from "./tresc";

// Pięć części miasta: dzielnice i sprawy, z którymi ludzie dzwonią.
export function KatowiceDzielnice() {
  return (
    <section aria-labelledby="dzielnice-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="rounded-2xl bg-zielony-ciemny py-11 text-white [--obwodka:#fff] sm:py-20 lg:py-24">
        <div className="wrap">
          <h2 id="dzielnice-h2" className="naglowek-sekcji max-w-[17em]">
            Dojeżdżamy do wszystkich 22&nbsp;dzielnic Katowic
          </h2>
          <JednoOtwarte start="0" tag="ul" className="zwijane mt-8 border-b border-white/20 lg:mt-14">
            {czesci.map((c, i) => (
              <li
                key={c.nazwa}
                className="border-t border-white/20 py-7 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:py-8"
              >
                <Zwijany nr={i} tytul={c.nazwa} className="text-[28px] leading-tight">
                  <p className="mt-2 max-w-[420px] text-na-zielonym">{bezSierot(c.dzielnice.join(", "))}</p>
                  <ul className="grid gap-x-8 gap-y-4 sm:mt-5 sm:grid-cols-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
                    {c.sprawy.map(([sytuacja, usluga, slug]) => (
                      <li key={sytuacja} className="flex flex-col">
                        <p className="text-lg leading-snug">{bezSierot(sytuacja)}</p>
                        <a href={`/${slug}`} className="group inline-flex min-h-11 items-center font-semibold">
                          <span className="underline decoration-1 underline-offset-4 group-hover:decoration-2">{usluga}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </Zwijany>
              </li>
            ))}
          </JednoOtwarte>
        </div>
      </div>
    </section>
  );
}
