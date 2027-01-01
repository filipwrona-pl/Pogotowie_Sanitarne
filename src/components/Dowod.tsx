import Image from "@/components/Zdjecie";
import { OpinieKaruzela } from "./OpinieKaruzela";
import { Opowiesc } from "./Opowiesc";
import { ZdjecieNagle } from "./ZdjecieNagle";
import pickup from "@/zdjecia/auto-firmowe-pickup.jpg";
import ekipa from "@/zdjecia/ekipa-przy-aucie.jpg";

export function Dowod() {
  return (
    <section
      id="o-firmie"
      aria-labelledby="dowod-h2"
      className="jasna overflow-x-clip pt-11 pb-11 sm:pt-20 sm:pb-28 lg:pt-28 lg:pb-[max(11rem,24vh)]"
    >
      <div className="wrap">
        {/* Krótka opowieść o firmie. Słowa ciemnieją w trakcie
            czytania, akapity przeplatają się ze zdjęciami. */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end lg:gap-16 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div>
            <h2 id="dowod-h2" className="naglowek-sekcji">
              Kto przyjedzie na zlecenie
            </h2>
            <Opowiesc
              className="mt-8 lg:mt-10"
              tekst="Pogotowie Sanitarne prowadzi **Bartłomiej Wójcik**, krajowy konsultant do spraw dezynfekcji funeralnej i biolog terenowy."
            />
            <Opowiesc
              className="mt-7 lg:mt-9"
              tekst="Pracujemy dla osób prywatnych, wspólnot, zarządców budynków i firm."
            />
            {/* Uprawnienia, certyfikaty, OC: miejsce na rząd dokumentów. */}
          </div>
          <ZdjecieNagle>
            <Image
              src={pickup}
              alt="Oznakowany samochód terenowy Pogotowia Sanitarnego w hali"
              quality={70}
              sizes="(min-width: 1280px) 380px, (min-width: 1024px) 320px, 100vw"
              className="aspect-[4/3] h-auto w-full rounded-xl object-cover max-sm:aspect-[16/10] lg:aspect-[4/5]"
              placeholder="blur"
            />
          </ZdjecieNagle>
        </div>

        <div className="mt-10 grid gap-8 sm:mt-14 sm:gap-10 lg:mt-24 lg:grid-cols-[400px_minmax(0,1fr)] lg:items-center lg:gap-16 xl:grid-cols-[500px_minmax(0,1fr)]">
          <ZdjecieNagle kat={-3} className="max-lg:order-last">
            <Image
              src={ekipa}
              alt="Ekipa Pogotowia Sanitarnego wyładowuje sprzęt z oklejonego auta firmy"
              quality={70}
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 400px, 100vw"
              className="h-auto w-full rounded-xl max-sm:aspect-[16/10] max-sm:object-cover"
              placeholder="blur"
            />
          </ZdjecieNagle>
          <div>
            <Opowiesc tekst="Metody i środki dobieramy do rodzaju i skali zanieczyszczenia. Mamy specjalistyczny sprzęt i preparaty, a kilka usług połączymy w jednym zleceniu." />
          </div>
        </div>

        <div id="opinie" className="mt-10 sm:mt-20 lg:mt-28">
          <OpinieKaruzela />
        </div>
      </div>
    </section>
  );
}
