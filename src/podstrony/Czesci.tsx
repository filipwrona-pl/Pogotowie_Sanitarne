import Link from "next/link";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { ListaPytan } from "@/components/Pytania";
import { firma, grupyUslug } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import type { Podstrona } from "./typy";

// Drobne części wspólne podstron usług. Kolory dziedziczą z tła, na którym stoją.

// Ze slugiem usługi pokazują też jej grupę. Na telefonie widać wtedy tylko powrót do grupy,
// bo cała ścieżka nie mieści się w jednej linii, a nazwa usługi stoi zaraz niżej w H1.
export function Okruszki({ nazwa, slug, className = "" }: { nazwa: string; slug?: string; className?: string }) {
  const grupa = grupyUslug.find((g) => g.slug && g.uslugi.some((u) => u.slug === slug));
  const kreska = (
    <span aria-hidden="true" className="mx-2">
      /
    </span>
  );
  return (
    <nav aria-label="Ścieżka" className={`flex items-center whitespace-nowrap max-[359px]:text-sm ${className}`}>
      <span className={grupa ? "contents max-sm:hidden" : "contents"}>
        <Link href="/" className="group inline-flex min-h-11 items-center font-semibold">
          <span className="podkreslenie">Strona główna</span>
        </Link>
        {kreska}
      </span>
      {grupa && (
        <>
          <Link href={`/${grupa.slug}`} className="group inline-flex min-h-11 items-center font-semibold">
            <span aria-hidden="true" className="mr-2 sm:hidden">
              ←
            </span>
            <span className="podkreslenie">{grupa.krotkaNazwa ?? grupa.nazwa}</span>
          </Link>
          <span className="contents max-sm:hidden">{kreska}</span>
        </>
      )}
      <span aria-current="page" className={grupa ? "max-sm:sr-only" : ""}>
        {nazwa}
      </span>
    </nav>
  );
}

// Pytania na tle strony. Linia u góry oddziela je od poprzedniej jasnej sekcji, po ciemnej wyspie jest zbędna.
export function PytaniaPodstrony({ p, linia = true }: { p: Podstrona; linia?: boolean }) {
  return (
    <section aria-labelledby="pytania-h2" className="wrap">
      <div className={`py-11 sm:py-20 lg:py-28 ${linia ? "border-t border-linia-2" : ""}`}>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="flex flex-col items-start gap-6 lg:gap-10">
            <div className="flex-1">
              <h2 id="pytania-h2" className="naglowek-sekcji lg:sticky lg:top-28">
                {bezSierot(p.pytania.naglowek)}
              </h2>
            </div>
            <PrzyciskOdslon href={firma.telefonHref} className="max-md:hidden!">
              Zadzwoń: <span className="liczby">{firma.telefon}</span>
            </PrzyciskOdslon>
          </div>
          <div>
            <ListaPytan lista={p.pytania.lista.filter((q) => !q.szkic)} />
          </div>
        </div>
      </div>
    </section>
  );
}
