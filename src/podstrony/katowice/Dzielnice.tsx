import { podstronyMiast } from "@/lib/podstronyMiast";
import { Spodek } from "./Spodek";

const miejscowosci = podstronyMiast.find((m) => m.slug === "katowice")!.okolice.miejscowosci;

export function KatowiceDzielnice() {
  return (
    <section aria-labelledby="dzielnice-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="overflow-hidden rounded-2xl bg-zielony-ciemny py-14 text-white sm:py-20 lg:py-24">
        <div className="wrap grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <h2 id="dzielnice-h2" className="naglowek-sekcji">
            Dojeżdżamy do wszystkich 22&nbsp;dzielnic Katowic
          </h2>
          <p className="max-w-[500px] text-lg text-mieta-tekst">
            Przyjeżdżamy z&nbsp;Gliwic. Kopuła Spodka to śródmieście, a&nbsp;światła na obwodzie to pozostałe strony
            miasta. Wybierz swoją.
          </p>
        </div>
        <Spodek />
        <div className="wrap">
          <div className="mt-8 border-t border-white/20 pt-6 lg:mt-14 lg:grid lg:grid-cols-2 lg:gap-16 lg:pt-8">
            <h3 className="text-[22px] leading-tight lg:text-[28px]">Poza Katowicami</h3>
            <p className="mt-2 text-lg text-mieta-tekst lg:mt-0 lg:text-[22px] lg:leading-normal">
              {miejscowosci.slice(0, -1).join(", ")} i&nbsp;{miejscowosci.at(-1)}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
