"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma, grupyPytan, grupyUslug, type Pytanie } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";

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

// Otwarte jest najwyżej jedno pytanie. Strona się nie przewija, chyba że zwijana wyżej odpowiedź
// wciągnęłaby kliknięty wiersz pod nagłówek strony: wtedy wiersz zatrzymuje się tuż pod nim.
const POD_NAGLOWKIEM = 104;

function useJednoOtwarte(naStart?: string) {
  const [otwarte, setOtwarte] = useState<string | undefined>(naStart);
  const przerwij = useRef<(() => void) | undefined>(undefined);
  useEffect(() => () => przerwij.current?.(), []);

  function przelacz(pytanie: string, przycisk: HTMLElement) {
    przerwij.current?.();
    setOtwarte(otwarte === pytanie ? undefined : pytanie);

    const granica = Math.min(przycisk.getBoundingClientRect().top, POD_NAGLOWKIEM);
    const koniec = performance.now() + 650;
    let klatka = 0;
    const zdarzenia = ["wheel", "touchmove", "keydown"] as const;
    const stop = () => {
      cancelAnimationFrame(klatka);
      zdarzenia.forEach((z) => window.removeEventListener(z, stop));
    };
    const trzymaj = () => {
      const roznica = przycisk.getBoundingClientRect().top - granica;
      if (roznica <= -1) window.scrollBy({ top: roznica, behavior: "instant" });
      if (performance.now() < koniec) klatka = requestAnimationFrame(trzymaj);
      else stop();
    };
    zdarzenia.forEach((z) => window.addEventListener(z, stop, { passive: true }));
    klatka = requestAnimationFrame(trzymaj);
    przerwij.current = stop;
  }

  return { otwarte, przelacz };
}

// Numery telefonów i adresy e-mail w odpowiedziach są linkami.
function zKontaktem(tekst: string) {
  return tekst.split(/(\d{3} \d{3} \d{3}|\d{2} \d{3} \d{2} \d{2}|[\w.]+@[\w-]+\.pl)/).map((czesc, i) =>
    i % 2 ? (
      <a
        key={i}
        href={czesc.includes("@") ? `mailto:${czesc}` : `tel:+48${czesc.replace(/ /g, "")}`}
        className="liczby font-semibold whitespace-nowrap text-zielony-ciemny underline underline-offset-4"
      >
        {czesc}
      </a>
    ) : (
      bezSierot(czesc)
    ),
  );
}

function Wiersz({
  p,
  otwarty,
  przelacz,
  poziom: Naglowek = "h4",
}: {
  p: Pytanie;
  otwarty: boolean;
  przelacz: (pytanie: string, przycisk: HTMLElement) => void;
  poziom?: "h3" | "h4";
}) {
  const id = useId();
  const usluga = p.usluga && nazwyUslug.get(p.usluga);

  return (
    <li className="border-t border-linia-2">
      <Naglowek className="font-sans text-lg leading-snug font-semibold tracking-normal">
        <button
          type="button"
          id={`${id}-p`}
          aria-expanded={otwarty}
          aria-controls={`${id}-o`}
          onClick={(e) => przelacz(p.pytanie, e.currentTarget)}
          className="pytanie"
        >
          <span className="pytanie-tekst">{bezSierot(p.pytanie)}</span>
          <ChevronDown
            aria-hidden="true"
            className="pytanie-ikona size-5 shrink-0"
            strokeWidth={2.2}
          />
        </button>
      </Naglowek>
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
            <p className="text-tekst-2">{zKontaktem(p.odpowiedz)}</p>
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

// Krótka lista pytań na podstronę, bez podziału na grupy.
export function ListaPytan({ lista }: { lista: Pytanie[] }) {
  const { otwarte, przelacz } = useJednoOtwarte(lista[0]?.pytanie);
  return (
    <ul className="border-b border-linia-2">
      {lista.map((p) => (
        <Wiersz key={p.pytanie} p={p} otwarty={otwarte === p.pytanie} przelacz={przelacz} poziom="h3" />
      ))}
    </ul>
  );
}

export function Pytania() {
  const { otwarte, przelacz } = useJednoOtwarte(grupy[0]?.pytania[0]?.pytanie);
  return (
    <section
      id="pytania"
      aria-labelledby="pytania-h2"
      className="pt-20 pb-14 md:pb-20 lg:py-28"
    >
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:grid-rows-[1fr_auto] lg:gap-x-16 lg:gap-y-12">
        <div>
          <h2 id="pytania-h2" className="naglowek-sekcji lg:sticky lg:top-28">
            Pytania o&nbsp;cenę, dojazd i&nbsp;sprzątanie
          </h2>
        </div>

        <div className="space-y-12 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:space-y-14">
          {grupy.map((g) => (
            <div key={g.nazwa}>
              <h3 className="mb-4 text-[22px] leading-[1.15] text-zielony-ciemny lg:text-[28px]">
                {g.nazwa}
              </h3>
              <ul className="border-b border-linia-2">
                {g.pytania.map((p) => (
                  <Wiersz key={p.pytanie} p={p} otwarty={otwarte === p.pytanie} przelacz={przelacz} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Na telefonie ukryte: zaraz niżej jest kontakt z tym samym numerem. */}
        <div className="max-md:hidden lg:col-start-1 lg:row-start-2">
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
