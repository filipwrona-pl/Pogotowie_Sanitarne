import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { podstronyMiast } from "@/lib/podstronyMiast";
import { bezSierot } from "@/lib/tekst";
import zamglawiacz from "@/zdjecia/hero-szkolenie.jpg";
import styl from "./style.module.css";

const opisy = podstronyMiast.find((m) => m.slug === "katowice")!.uslugi.opisy;

const uslugi = [
  ["po zgonie", "/sprzatanie-po-zgonie"],
  ["po zalaniu", "/sprzatanie-po-zalaniu"],
  ["po pożarze", "/sprzatanie-po-pozarze"],
  ["z ubezpieczenia", "/sprzatanie-z-ubezpieczenia"],
] as const;

// Nagłówek i nazwy usług czyta się jednym zdaniem: „W Katowicach sprzątamy… po zgonie”.
export function KatowiceUslugi() {
  return (
    <section aria-labelledby="uslugi-h2" className="py-14 sm:py-20 lg:py-28">
      <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <h2 id="uslugi-h2" className="naglowek-sekcji">
          W&nbsp;Katowicach sprzątamy
        </h2>
        <ul className="lg:row-span-2 lg:row-start-1 lg:col-start-2">
          {uslugi.map(([nazwa, href], i) => (
            <li key={href} className={`${styl.wiersz} border-t border-linia-2 py-5 lg:py-8 lg:first:border-t-0 lg:first:pt-0`}>
              <h3 className="text-[36px] leading-[1.1] sm:text-[44px] lg:text-[56px] lg:leading-[1.05]">
                <a href={href} className="group flex min-h-11 items-center justify-between gap-4 text-zielony-ciemny">
                  <span>
                    <span className="sr-only">Sprzątanie </span>
                    {bezSierot(nazwa)}
                  </span>
                  <ArrowRight aria-hidden="true" className="strzalka size-7 shrink-0 lg:size-9" />
                </a>
              </h3>
              <p className="mt-2 max-w-[540px] text-lg text-tekst-2 lg:mt-3">{bezSierot(opisy[i])}</p>
            </li>
          ))}
        </ul>
        <div className="zdjecie-zoom relative overflow-hidden rounded-xl max-lg:aspect-[4/3]">
          <Image
            src={zamglawiacz}
            alt="Mężczyzna w białym kombinezonie, masce i okularach trzyma zamgławiacz do dezynfekcji"
            fill
            sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
            placeholder="blur"
            className="object-cover object-[50%_40%]"
          />
        </div>
      </div>
    </section>
  );
}
