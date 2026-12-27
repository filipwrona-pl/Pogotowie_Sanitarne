import { ArrowRight } from "lucide-react";
import { firma } from "@/lib/dane";
import { WierszeUslug } from "@/components/WierszeUslug";

export function Uslugi() {
  return (
    <section
      id="uslugi"
      aria-labelledby="uslugi-h2"
      className="tlo-uslugi py-16 sm:py-20 lg:py-28"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="uslugi-h2"
            className="naglowek-sekcji"
          >
            Usługi Pogotowia Sanitarnego
          </h2>
          <a
            href={firma.telefonHref}
            className="group -my-2 inline-flex min-h-11 items-center gap-2 font-semibold text-zielony-ciemny"
          >
            <span className="podkreslenie">
              Nie widzisz swojej sytuacji? Zadzwoń
            </span>
            <ArrowRight aria-hidden="true" className="strzalka size-4" />
          </a>
        </div>

        <WierszeUslug />
      </div>
    </section>
  );
}
