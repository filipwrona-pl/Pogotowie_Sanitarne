import { useId } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import { firma, grupyPytan, grupyUslug, type Pytanie } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import { naStart } from "@/lib/wybor";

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

// Otwarte jest najwyżej jedno pytanie, na start pierwsze. Numer pytania: grupa i miejsce w grupie.
const wybor = naStart("0-0");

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
  nr,
  poziom: Naglowek = "h4",
}: {
  p: Pytanie;
  nr: string;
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
          {...wybor.opcja(nr, "aria-expanded")}
          data-odznacz=""
          aria-controls={`${id}-o`}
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
        {...wybor.dla(nr)}
        data-wylacz=""
        inert={nr !== "0-0"}
        className="group/odpowiedz grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[var(--ease-miekki)] data-jest:grid-rows-[1fr]"
      >
        <div className="overflow-hidden">
          <div className="max-w-[620px] pt-4 pb-7 opacity-0 transition-opacity duration-500 ease-[var(--ease-miekki)] group-data-jest/odpowiedz:opacity-100">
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
  return (
    <JednoOtwarte start="0-0">
      <ul className="border-b border-linia-2">
        {lista.map((p, i) => (
          <Wiersz key={p.pytanie} p={p} nr={`0-${i}`} poziom="h3" />
        ))}
      </ul>
    </JednoOtwarte>
  );
}

export function Pytania() {
  return (
    <section
      id="pytania"
      aria-labelledby="pytania-h2"
      className="pt-14 pb-11 sm:pt-20 sm:pb-14 md:pb-20 lg:py-28"
    >
      <div className="wrap grid gap-6 sm:gap-10 lg:grid-cols-[1fr_1.4fr] lg:grid-rows-[1fr_auto] lg:gap-x-16 lg:gap-y-12">
        <div>
          <h2 id="pytania-h2" className="naglowek-sekcji lg:sticky lg:top-28">
            Pytania o&nbsp;cenę, dojazd i&nbsp;sprzątanie
          </h2>
        </div>

        <JednoOtwarte start="grupa:0 0-0" className="zwijane space-y-12 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:space-y-14">
          {grupy.map((g, i) => (
            <div key={g.nazwa}>
              <Zwijany
                nr={i}
                grupa="grupa:"
                tytul={g.nazwa}
                className="mb-4 text-[22px] leading-[1.15] text-zielony-ciemny lg:text-[28px]"
              >
                <ul className="border-linia-2 sm:border-b">
                  {g.pytania.map((p, j) => (
                    <Wiersz key={p.pytanie} p={p} nr={`${i}-${j}`} />
                  ))}
                </ul>
              </Zwijany>
            </div>
          ))}
        </JednoOtwarte>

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
