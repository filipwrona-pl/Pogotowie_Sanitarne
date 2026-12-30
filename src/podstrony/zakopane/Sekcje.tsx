import { DwieCzesci } from "@/components/DwieCzesci";
import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import Image from "@/components/Zdjecie";
import { ArrowRight } from "lucide-react";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { zakopane } from "@/lib/podstronyMiast";
import { bezSierot } from "@/lib/tekst";
import podnosnik from "@/zdjecia/auto-podnosnik.jpg";
import { LINKI_ZIELONE } from "../CzesciGrup";
import { uslugiMiasta } from "../miasta";
import { miejscowosci } from "./miejscowosci";

const { naglowek, lista } = uslugiMiasta("zakopane");
const [zgon, ...pozostale] = lista;

function Nazwa({ href, children, wZwijanym = false }: { href: string; children: string; wZwijanym?: boolean }) {
  return (
    <a href={href} className={`group inline-flex items-center gap-3 text-zielony-ciemny ${wZwijanym ? "sm:min-h-11" : "min-h-11"}`}>
      <span>
        <span className="podkreslenie">{bezSierot(children)}</span>
      </span>
      <ArrowRight aria-hidden="true" className={`strzalka size-6 shrink-0 ${wZwijanym ? "max-sm:hidden" : ""}`} />
    </a>
  );
}

// Sprzątanie po zgonie jako główna sprawa obok zdjęcia, pozostałe trzy usługi w spokojnych wierszach.
export function ZakopaneUslugi() {
  return (
    <section aria-labelledby="uslugi-h2" className="jasna py-11 sm:py-20 lg:py-28">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-16">
          <div className="flex flex-col gap-8 md:justify-between">
            <h2 id="uslugi-h2" className="naglowek-sekcji">
              <DwieCzesci tekst={naglowek} />
            </h2>
            <div>
              <h3 className="text-[28px] leading-tight lg:text-[36px]">
                <Nazwa href={zgon.href}>{zgon.nazwa}</Nazwa>
              </h3>
              <p className={`mt-3 max-w-[620px] text-lg text-tekst-2 lg:text-[22px] lg:leading-normal ${LINKI_ZIELONE}`}>{zeZnacznikami(zgon.opis)}</p>
            </div>
          </div>
          <div className="zdjecie-zoom relative overflow-hidden rounded-xl max-md:aspect-[16/10] md:min-h-[360px] lg:min-h-[460px]">
            <Image
              src={podnosnik}
              alt="Auto firmy z podnośnikiem koszowym"
              fill
              sizes="(min-width: 1024px) 441px, (min-width: 768px) 53vw, 95vw"
              placeholder="blur"
              className="object-cover object-[56%_70%]"
            />
          </div>
        </div>
        <JednoOtwarte start="0" tag="ul" className="zwijane mt-8 sm:mt-10 lg:mt-16">
          {pozostale.map(({ nazwa, href, opis }, i) => (
            <li key={href} className="grid gap-x-16 gap-y-1 border-t border-linia-2 py-5 last:pb-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-7">
              <Zwijany nr={i} className="text-[22px] leading-tight lg:text-[28px]" tytul={<Nazwa href={href} wZwijanym>{nazwa}</Nazwa>}>
                <p className={`text-tekst-2 sm:text-lg ${LINKI_ZIELONE}`}>{zeZnacznikami(opis)}</p>
              </Zwijany>
            </li>
          ))}
        </JednoOtwarte>
      </div>
    </section>
  );
}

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
              Kościelisko leży prawie 500 metrów wyżej niż Rabka-Zdrój. Przy każdej miejscowości jest przykład sprawy, w&nbsp;której pomagamy.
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
