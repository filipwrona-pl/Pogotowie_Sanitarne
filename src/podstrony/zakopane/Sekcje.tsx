import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { zakopane } from "@/lib/podstronyMiast";
import { bezSierot } from "@/lib/tekst";
import { miejscowosci } from "./miejscowosci";

// Miejscowości Podhala od najwyżej położonej, każda z przykładem sprawy.
export function ZakopanePodhale() {
  return (
    <section aria-labelledby="podhale-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="rounded-2xl bg-zielony-ciemny py-11 text-white [--obwodka:#fff] sm:py-20 lg:py-24">
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 id="podhale-h2" className="naglowek-sekcji">
              {bezSierot(zakopane.okolice.naglowek)}
            </h2>
            <p className="max-w-[500px] text-lg text-na-zielonym">
              Przy każdej miejscowości jest przykład sprawy, w której pomagamy.
            </p>
          </div>
          <JednoOtwarte start="0" tag="ul" className="zwijane mt-8 grid gap-x-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {[...miejscowosci].reverse().map((p, i) => (
              <li key={p.nazwa} className="border-t border-white/20 py-6 lg:pb-10">
                <Zwijany
                  nr={i}
                  className="flex items-baseline justify-between gap-4 text-[22px] leading-tight"
                  tytul={
                    <>
                      {p.nazwa}{" "}
                      <span className="liczby shrink-0 font-sans text-base font-normal tracking-normal text-na-zielonym max-sm:ml-2 max-sm:text-sm">
                        {p.m} m n.p.m.
                      </span>
                    </>
                  }
                >
                  <p className="mt-2 text-na-zielonym [&_a]:font-semibold [&_a]:text-white [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4 [&_a:hover]:decoration-2">
                    {zeZnacznikami(p.tekst)}
                  </p>
                </Zwijany>
              </li>
            ))}
          </JednoOtwarte>
        </div>
      </div>
    </section>
  );
}
