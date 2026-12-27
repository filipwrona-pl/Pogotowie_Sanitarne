import { PostepTasmy } from "@/components/klient/PostepTasmy";
import Image from "@/components/Zdjecie";
import { ArrowRight } from "lucide-react";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import pickup from "@/zdjecia/auto-firmowe-pickup.jpg";
import { LINKI_ZIELONE } from "../CzesciGrup";
import { uslugiMiasta } from "../miasta";

const { naglowek, lista } = uslugiMiasta("katowice");

// Nagłówek i zdjęcie po lewej, cztery główne usługi w wierszach po prawej.
export function KatowiceUslugi() {
  return (
    <section aria-labelledby="uslugi-h2" className="jasna py-11 sm:py-20 lg:py-28">
      <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <h2 id="uslugi-h2" className="naglowek-sekcji">
          {bezSierot(naglowek)}
        </h2>
        <ul className="tasma lg:row-span-2 lg:row-start-1 lg:col-start-2">
          {lista.map(({ nazwa, href, opis }) => (
            <li key={href} className="border-t border-linia-2 py-5 lg:py-7 lg:first:border-t-0 lg:first:pt-0">
              <h3 className="text-[22px] leading-tight sm:text-[28px]">
                <a href={href} className="group flex min-h-11 items-center justify-between gap-4 text-zielony-ciemny">
                  <span>
                    <span className="podkreslenie">{bezSierot(nazwa)}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="strzalka size-6 shrink-0" />
                </a>
              </h3>
              <p className={`mt-2 text-tekst-2 sm:text-lg ${LINKI_ZIELONE}`}>{zeZnacznikami(opis)}</p>
            </li>
          ))}
        </ul>
        <PostepTasmy ile={lista.length} />
        <div className="zdjecie-zoom relative overflow-hidden rounded-xl max-lg:aspect-[4/3]">
          <Image
            src={pickup}
            alt="Oklejony pickup Pogotowia Sanitarnego w garażu"
            fill
            sizes="(min-width: 1280px) 463px, (min-width: 1024px) 49vw, 95vw"
            placeholder="blur"
            className="object-cover object-[50%_62%]"
          />
        </div>
      </div>
    </section>
  );
}
