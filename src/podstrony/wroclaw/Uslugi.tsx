import Image from "@/components/Zdjecie";
import { ArrowRight } from "lucide-react";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import auto from "@/zdjecia/auto-biale.jpg";
import { LINKI_ZIELONE } from "../CzesciGrup";
import { uslugiMiasta } from "../miasta";

const { naglowek, lista } = uslugiMiasta("wroclaw");
const [zgon, zalanie, pozar, ubezpieczenie] = lista;

function Usluga({ u, className = "", duza = false }: { u: typeof zgon; className?: string; duza?: boolean }) {
  return (
    <div data-pojaw className={className}>
      <h3 className={duza ? "text-[22px] leading-tight sm:text-[28px] xl:text-[36px]" : "text-[22px] leading-tight"}>
        <a href={u.href} className="group inline-flex min-h-11 items-center gap-3 text-zielony-ciemny">
          <span>
            <span className="podkreslenie">{bezSierot(u.nazwa)}</span>
          </span>
          <ArrowRight aria-hidden="true" className="strzalka size-5 shrink-0" />
        </a>
      </h3>
      <p className={`mt-1 text-tekst-2 sm:text-lg sm:mt-2 ${LINKI_ZIELONE}`}>{zeZnacznikami(u.opis)}</p>
    </div>
  );
}

// Cztery główne usługi wokół zdjęcia auta: jedna duża obok nagłówka, dwie przy zdjęciu, jedna pod nim.
export function Uslugi() {
  return (
    <section aria-labelledby="uslugi-h2" className="jasna py-11 sm:py-20 lg:py-28">
      <div className="wrap grid lg:grid-cols-12 lg:gap-x-10">
        <h2 id="uslugi-h2" className="naglowek-sekcji lg:col-span-5">
          {bezSierot(naglowek)}
        </h2>
        <Usluga u={zgon} duza className="py-6 lg:col-span-7 lg:pt-2 lg:pb-14" />
        <div className="zdjecie-zoom relative aspect-[16/8] sm:aspect-[16/10] overflow-hidden rounded-xl max-lg:mb-2 lg:col-span-8 lg:aspect-[2/1]">
          <Image
            src={auto}
            alt="Białe auto dostawcze Pogotowia Sanitarnego"
            fill
            sizes="(min-width: 1280px) 771px, (min-width: 1024px) 62vw, (min-width: 768px) 105vw, 106vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
        <div className="sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:gap-x-10 lg:col-span-4 lg:flex lg:flex-col lg:justify-between">
          <Usluga u={zalanie} className="py-5 lg:pt-0" />
          <Usluga u={pozar} className="border-linia-2 py-5 max-sm:border-t lg:border-t lg:pb-0" />
        </div>
        <Usluga
          u={ubezpieczenie}
          className="border-linia-2 pt-5 max-lg:border-t lg:col-span-12 lg:mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:border-y lg:py-7"
        />
      </div>
    </section>
  );
}
