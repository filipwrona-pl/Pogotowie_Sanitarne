import { firma } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import { OcenaFixly } from "./OcenaFixly";
import { PrzyciskOdslon } from "./PrzyciskOdslon";

// Telefon, formularz, godziny i ocena na pierwszym ekranie. Atrybut data-hero-kontakt steruje dolnym paskiem na telefonie.
// Drugi przycisk dopiero od 640 px, na telefonie wypchnąłby numer z pierwszego ekranu.
export function KontaktHero({
  ciemne = false,
  sprawa,
  className = "",
}: {
  ciemne?: boolean;
  sprawa?: string; // w jakiej sprawie dzwonić, tylko w artykułach
  className?: string;
}) {
  const drobne = sprawa ? "text-base" : ciemne ? "text-na-zielonym" : "text-tekst-2";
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
      <p className={`mt-3 ${drobne}`}>{sprawa ? `${bezSierot(sprawa)} ${firma.godziny}.` : firma.godziny}</p>
      <OcenaFixly className={sprawa ? drobne : `-mt-1 ${drobne}`} />
    </div>
  );
}
