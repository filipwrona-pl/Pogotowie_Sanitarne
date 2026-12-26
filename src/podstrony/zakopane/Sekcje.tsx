import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { zakopane } from "@/lib/podstronyMiast";
import { bezSierot } from "@/lib/tekst";
import podnosnik from "@/zdjecia/auto-podnosnik.jpg";
import { Podhale } from "./Podhale";

const [zgon, zalanie, pozar, ubezpieczenie] = zakopane.uslugi.opisy;

const pozostale = [
  ["Sprzątanie po pożarze", "/sprzatanie-po-pozarze", pozar],
  ["Sprzątanie po zgonie", "/sprzatanie-po-zgonie", zgon],
  ["Sprzątanie z ubezpieczenia", "/sprzatanie-z-ubezpieczenia", ubezpieczenie],
] as const;

function Nazwa({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="group inline-flex min-h-11 items-center gap-3 text-zielony-ciemny">
      <span>
        <span className="podkreslenie">{bezSierot(children)}</span>
      </span>
      <ArrowRight aria-hidden="true" className="strzalka size-6 shrink-0" />
    </a>
  );
}

// Zalanie jako główna sprawa obok zdjęcia, pozostałe trzy usługi w spokojnych wierszach.
export function ZakopaneUslugi() {
  return (
    <section aria-labelledby="uslugi-h2" className="py-14 sm:py-20 lg:py-28">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-16">
          <div className="flex flex-col gap-8 md:justify-between">
            <h2 id="uslugi-h2" className="naglowek-sekcji">
              {bezSierot(zakopane.uslugi.naglowek)}
            </h2>
            <div>
              <h3 className="text-[28px] leading-tight sm:text-[36px] lg:text-[44px]">
                <Nazwa href="/sprzatanie-po-zalaniu">Sprzątanie po zalaniu</Nazwa>
              </h3>
              <p className="mt-3 max-w-[560px] text-lg text-tekst-2 lg:text-[22px] lg:leading-normal">
                {bezSierot(zalanie)}
              </p>
            </div>
          </div>
          <div className="zdjecie-zoom relative overflow-hidden rounded-xl max-md:aspect-[16/10] md:min-h-[360px] lg:min-h-[460px]">
            <Image
              src={podnosnik}
              alt="Auto firmy z podnośnikiem koszowym"
              fill
              sizes="(min-width: 1280px) 460px, (min-width: 768px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover object-[56%_70%]"
            />
          </div>
        </div>
        <ul className="mt-10 lg:mt-16">
          {pozostale.map(([nazwa, href, opis]) => (
            <li
              key={href}
              className="grid gap-x-16 gap-y-1 border-t border-linia-2 py-5 last:pb-0 lg:grid-cols-2 lg:items-center lg:py-7"
            >
              <h3 className="text-[22px] leading-tight lg:text-[28px]">
                <Nazwa href={href}>{nazwa}</Nazwa>
              </h3>
              <p className="text-lg text-tekst-2">{bezSierot(opis)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ZakopanePodhale() {
  return (
    <section aria-labelledby="podhale-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="[container-type:inline-size]">
        <Podhale>
          <h2 id="podhale-h2" className="naglowek-sekcji max-w-[560px]">
            {bezSierot(zakopane.okolice.naglowek)}
          </h2>
          <p className="mt-5 max-w-[390px] text-lg text-mieta-tekst">
            Kościelisko leży prawie 500 metrów wyżej niż Rabka-Zdrój. Wybierz miejscowość i&nbsp;zobacz przykład sprawy,
            w&nbsp;której pomagamy.
          </p>
        </Podhale>
      </div>
    </section>
  );
}
