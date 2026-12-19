"use client";

import { useId, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma, grupyPytan, grupyUslug, type Pytanie } from "@/lib/dane";

// Pytania i odpowiedzi w czterech grupach.
// Po lewej nagłówek jedzie razem z ekranem, aż dojdzie do przycisku telefonu na dole kolumny.
// Style najechania: .pytanie w globals.css.

// Odpowiedzi oznaczone jako szkic czekają na potwierdzenie od firmy i nie trafiają na stronę.
const grupy = grupyPytan
  .map((g) => ({ ...g, pytania: g.pytania.filter((p) => !p.szkic) }))
  .filter((g) => g.pytania.length > 0);

const nazwyUslug = new Map<string, string>([
  ...grupyUslug.flatMap((g) => g.uslugi.map((u) => [u.slug, u.nazwa] as const)),
  ["cala-polska", "Zlecenia w całej Polsce"],
]);

// Jednoliterowe słowa („z”, „i”, „w”) trzymają się następnego, żeby nie zostawały na końcu linii.
const bezSierot = (tekst: string) => tekst.replace(/(?<=^|\s)([aiouwz]) /gi, "$1\u00a0");

// Każde pytanie otwiera się niezależnie: zamykanie poprzedniego przesuwałoby stronę pod kursorem.
function Wiersz({ p, naStart }: { p: Pytanie; naStart: boolean }) {
  const [otwarty, setOtwarty] = useState(naStart);
  const id = useId();
  const usluga = p.usluga && nazwyUslug.get(p.usluga);

  return (
    <li className="border-t border-linia-2">
      <h4 className="font-sans text-lg leading-snug font-semibold tracking-normal">
        <button
          type="button"
          id={`${id}-p`}
          aria-expanded={otwarty}
          aria-controls={`${id}-o`}
          onClick={() => setOtwarty(!otwarty)}
          className="pytanie"
        >
          <span className="pytanie-tekst">{bezSierot(p.pytanie)}</span>
          <ChevronDown
            aria-hidden="true"
            className="pytanie-ikona size-5 shrink-0"
            strokeWidth={2.2}
          />
        </button>
      </h4>
      <div
        id={`${id}-o`}
        role="region"
        aria-labelledby={`${id}-p`}
        inert={!otwarty}
        className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-miekki)] ${
          otwarty ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`max-w-[620px] pt-4 pb-7 transition-opacity duration-500 ease-[var(--ease-miekki)] ${
              otwarty ? "opacity-100" : "opacity-0"
            }`}
          >
            <p className="text-tekst-2">{bezSierot(p.odpowiedz)}</p>
            {usluga && (
              <a
                href={`/${p.usluga}`}
                className="group mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-zielony-ciemny"
              >
                <span className="podkreslenie">{usluga}</span>
                <ArrowRight aria-hidden="true" className="strzalka size-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export function Pytania() {
  return (
    <section
      id="pytania"
      aria-labelledby="pytania-h2"
      className="py-20 lg:py-28"
    >
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:grid-rows-[1fr_auto] lg:gap-x-16 lg:gap-y-12">
        <div>
          <h2 id="pytania-h2" className="naglowek-sekcji lg:sticky lg:top-28">
            Masz pytania? Sprawdź odpowiedzi
          </h2>
        </div>

        <div className="space-y-12 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:space-y-14">
          {grupy.map((g, i) => (
            <div key={g.nazwa}>
              <h3 className="mb-4 text-[24px] leading-[1.15] text-zielony-ciemny lg:text-[26px]">
                {g.nazwa}
              </h3>
              <ul className="border-b border-linia-2">
                {g.pytania.map((p, j) => (
                  <Wiersz key={p.pytanie} p={p} naStart={i === 0 && j === 0} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <p className="max-w-[360px] text-lg text-tekst-2">
            Nie ma tu Twojego pytania? Zadzwoń, odbieramy codziennie od 8 do 20.
          </p>
          <PrzyciskOdslon
            href={firma.telefonHref}
            className="mt-5 w-full sm:w-auto"
          >
            Zadzwoń: <span className="liczby">{firma.telefon}</span>
          </PrzyciskOdslon>
        </div>
      </div>
    </section>
  );
}
