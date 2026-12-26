import { Star } from "lucide-react";
import { firma } from "@/lib/dane";

// Jeden wiersz z oceną pod przyciskiem telefonu. Na ciemnym tle gwiazdka dziedziczy kolor tekstu.
export function OcenaFixly({ className = "" }: { className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 ${className}`}>
      <Star aria-hidden="true" className="size-4 shrink-0 fill-current" />
      <span>
        <a
          href={firma.fixlyUrl}
          target="_blank"
          rel="noopener"
          className="inline-block py-2.5 font-semibold underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          <span className="liczby">{firma.fixlyOcena}</span> na Fixly, {firma.fixlyOpinie}&nbsp;opinii
        </a>
        , od {firma.odRoku}&nbsp;roku
      </span>
    </p>
  );
}
