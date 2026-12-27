import { PasekRuch } from "@/components/klient/PasekRuch";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma } from "@/lib/dane";

// Dolny pasek na telefonie i tablecie. Przy widocznym pasku słuchawka w nagłówku znika,
// żeby na ekranie nie było trzech czerwonych przycisków.
export function PasekMobilny() {
  return (
    <PasekRuch className="pasek-mobilny group fixed inset-x-0 bottom-0 z-40 translate-y-full border-t border-linia bg-tlo/95 px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-sm transition-transform duration-300 ease-[var(--ease-miekki)] not-inert:translate-y-0 lg:hidden">
      <div className="grid grid-cols-[auto_1fr] gap-2 group-data-formularz:grid-cols-1">
        {/* Przy formularzu zostaje samo „Zadzwoń”, żeby drugi przycisk nie udawał wysyłki. */}
        <PrzyciskOdslon
          href="#kontakt"
          wariant="obrys"
          maly
          className="pasek-kontakt w-full bg-white group-data-formularz:hidden!"
        >
          Poproś o kontakt
        </PrzyciskOdslon>
        {/* Telefon po prawej, pod kciukiem. */}
        <PrzyciskOdslon href={firma.telefonHref} maly className="w-full">
          Zadzwoń
        </PrzyciskOdslon>
      </div>
    </PasekRuch>
  );
}
