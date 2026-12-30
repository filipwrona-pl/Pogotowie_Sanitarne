import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import Image from "@/components/Zdjecie";
import { ArrowRight } from "lucide-react";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import auto from "@/zdjecia/auto-biale.jpg";
import { LINKI_ZIELONE } from "../CzesciGrup";
import { uslugiMiasta } from "../miasta";

const { naglowek, lista } = uslugiMiasta("wroclaw");
const [zgon, zalanie, pozar, ubezpieczenie] = lista;

function Usluga({ nr, u, className = "", duza = false }: { nr: number; u: typeof zgon; className?: string; duza?: boolean }) {
  return (
    <div data-pojaw className={`max-sm:border-t max-sm:border-linia-2 ${className}`}>
      <Zwijany
        nr={nr}
        className={duza ? "text-[22px] leading-tight sm:text-[28px] xl:text-[36px]" : "text-[22px] leading-tight"}
        tytul={
          <a href={u.href} className="group inline-flex items-center gap-3 text-zielony-ciemny sm:min-h-11">
            <span>
              <span className="podkreslenie">{bezSierot(u.nazwa)}</span>
            </span>
            <ArrowRight aria-hidden="true" className="strzalka size-5 shrink-0 max-sm:hidden" />
          </a>
        }
      >
        <p className={`text-tekst-2 sm:mt-2 sm:text-lg ${LINKI_ZIELONE}`}>{zeZnacznikami(u.opis)}</p>
      </Zwijany>
    </div>
  );
}

// Cztery główne usługi wokół zdjęcia auta: jedna duża obok nagłówka, dwie przy zdjęciu, jedna pod nim.
// Na telefonie zdjęcie stoi pod nagłówkiem, a usługi są rozwijanymi wierszami.
export function Uslugi() {
  return (
    <section aria-labelledby="uslugi-h2" className="jasna py-11 sm:py-20 lg:py-28">
      <JednoOtwarte start="0" className="zwijane-luzne wrap grid lg:grid-cols-12 lg:gap-x-10">
        <h2 id="uslugi-h2" className="naglowek-sekcji max-sm:order-[-2] lg:col-span-5">
          {bezSierot(naglowek)}
        </h2>
        <Usluga nr={0} u={zgon} duza className="sm:py-6 lg:col-span-7 lg:pt-2 lg:pb-14" />
        <div className="zdjecie-zoom relative aspect-[16/8] max-sm:order-[-1] max-sm:mt-6 sm:aspect-[16/10] overflow-hidden rounded-xl max-lg:mb-2 lg:col-span-8 lg:aspect-[2/1]">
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
          <Usluga nr={1} u={zalanie} className="sm:py-5 lg:pt-0" />
          <Usluga nr={2} u={pozar} className="border-linia-2 sm:py-5 lg:border-t lg:pb-0" />
        </div>
        <Usluga
          nr={3}
          u={ubezpieczenie}
          className="border-linia-2 max-sm:border-b sm:pt-5 max-lg:border-t lg:col-span-12 lg:mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:border-y lg:py-7"
        />
      </JednoOtwarte>
    </section>
  );
}
