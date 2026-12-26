import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { wroclaw } from "@/lib/podstronyMiast";
import { bezSierot } from "@/lib/tekst";
import auto from "@/zdjecia/auto-biale.jpg";

const [zgon, zalanie, pozar, ubezpieczenie] = [
  ["Sprzątanie po zgonie", "/sprzatanie-po-zgonie"],
  ["Sprzątanie po zalaniu", "/sprzatanie-po-zalaniu"],
  ["Sprzątanie po pożarze", "/sprzatanie-po-pozarze"],
  ["Sprzątanie z ubezpieczenia", "/sprzatanie-z-ubezpieczenia"],
].map(([nazwa, href], i) => ({ nazwa, href, opis: wroclaw.uslugi.opisy[i] }));

function Usluga({ u, className = "", duza = false }: { u: typeof zgon; className?: string; duza?: boolean }) {
  return (
    <div data-pojaw className={className}>
      <h3 className={duza ? "text-[22px] leading-tight sm:text-[28px] xl:text-[36px]" : "text-[22px] leading-tight sm:text-[28px]"}>
        <a href={u.href} className="group inline-flex min-h-11 items-center gap-3 text-zielony-ciemny">
          <span>
            <span className="podkreslenie">{bezSierot(u.nazwa)}</span>
          </span>
          <ArrowRight aria-hidden="true" className="strzalka size-5 shrink-0" />
        </a>
      </h3>
      <p className={`mt-1 text-lg text-tekst-2 sm:mt-2 ${duza ? "xl:text-[22px] xl:leading-normal" : ""}`}>{bezSierot(u.opis)}</p>
    </div>
  );
}

// Cztery główne usługi wokół zdjęcia auta: jedna duża obok nagłówka, dwie przy zdjęciu, jedna pod nim.
export function Uslugi() {
  return (
    <section aria-labelledby="uslugi-h2" className="py-14 sm:py-20 lg:py-28">
      <div className="wrap grid lg:grid-cols-12 lg:gap-x-10">
        <h2 id="uslugi-h2" className="naglowek-sekcji lg:col-span-5">
          {bezSierot(wroclaw.uslugi.naglowek)}
        </h2>
        <Usluga u={zgon} duza className="py-6 lg:col-span-7 lg:pt-2 lg:pb-14" />
        <div className="zdjecie-zoom relative aspect-[16/10] overflow-hidden rounded-xl max-lg:mb-2 lg:col-span-8 lg:aspect-[2/1]">
          <Image
            src={auto}
            alt="Białe auto dostawcze Pogotowia Sanitarnego"
            fill
            sizes="(min-width: 1280px) 770px, (min-width: 1024px) 64vw, 100vw"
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
