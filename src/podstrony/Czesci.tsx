import Link from "next/link";
import { OcenaFixly } from "@/components/OcenaFixly";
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
    <nav aria-label="Ścieżka" className={`flex items-center whitespace-nowrap ${className}`}>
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

// Telefon, formularz, godziny i ocena na pierwszym ekranie. Atrybut data-hero-kontakt steruje dolnym paskiem na telefonie.
export function KontaktHero({ ciemne = false, className = "" }: { ciemne?: boolean; className?: string }) {
  const drobne = ciemne ? "text-mieta-tekst" : "text-tekst-2";
  return (
    <div className={className}>
      <div data-hero-kontakt className="flex flex-wrap gap-3">
        <PrzyciskOdslon href={firma.telefonHref} className="w-full sm:w-auto">
          Zadzwoń: <span className="liczby">{firma.telefon}</span>
        </PrzyciskOdslon>
        <PrzyciskOdslon href="#kontakt" wariant={ciemne ? "jasny" : "obrys"} className="max-sm:hidden!">
          Poproś o kontakt
        </PrzyciskOdslon>
      </div>
      <p className={`mt-3 ${drobne}`}>{firma.godziny}</p>
      <OcenaFixly className={`-mt-1 ${drobne}`} />
    </div>
  );
}

// Pytania na miętowej wyspie albo wprost na tle strony.
export function PytaniaPodstrony({ p, wyspa = true }: { p: Podstrona; wyspa?: boolean }) {
  return (
    <section aria-labelledby="pytania-h2" className={wyspa ? "px-3 sm:px-4" : ""}>
      <div className={wyspa ? "rounded-2xl bg-mieta-tlo py-14 sm:py-20" : "py-14 sm:py-20 lg:py-28"}>
        <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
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
          <div
            className={
              wyspa
                ? "lista-pelna rounded-xl bg-karta px-5 py-3 sm:px-8 sm:py-6 [&>ul]:border-b-0 [&>ul>li:first-child]:border-t-0"
                : ""
            }
          >
            <ListaPytan lista={p.pytania.lista.filter((q) => !q.szkic)} />
          </div>
        </div>
      </div>
    </section>
  );
}
