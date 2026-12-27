import { ArrowUpRight, Star } from "lucide-react";
import { firma, opinie, pytaniaONas } from "@/lib/dane";
import { FaktyOFirmie } from "./FaktyOFirmie";
import { HistoriaFirmy } from "./HistoriaFirmy";
import { Kontakt } from "./Kontakt";
import { ListaPytan } from "./Pytania";
import { Zleceniodawcy } from "./Zleceniodawcy";

// Odpowiedzi niepotwierdzone przez firmę nie trafiają na stronę.
const pytania = pytaniaONas.filter((p) => !p.szkic);

const opinia = opinie.find((o) => o.autor === "Alicja") ?? opinie[0];

// Dwa publiczne rejestry obok karty z opiniami.
const rejestry = [
  {
    kolor: "bg-zielony-ciemny text-white",
    liczba: "19",
    nazwa: "Centralny Rejestr Umów",
    opis: "Tyle umów z\u00a0instytucjami podpisaliśmy w\u00a0drugiej połowie 2026 roku.",
    href: "https://rejestrumow.gov.pl",
  },
  {
    kolor: "border border-linia-2 bg-karta text-zielony-ciemny",
    liczba: String(firma.odRoku),
    nazwa: "Rejestr firm CEIDG",
    opis: `Od tego roku działa firma. Wpisz w\u00a0wyszukiwarkę NIP ${firma.nip.replaceAll(" ", "\u00a0")}.`,
    href: "https://www.biznes.gov.pl/pl/wyszukiwarka-firm",
  },
];

function Podpis({ nazwa, opis }: { nazwa: string; opis: string }) {
  return (
    <span className="block">
      <span className="flex items-center justify-between gap-4 font-display text-[22px] leading-tight font-extrabold">
        {nazwa}
        <ArrowUpRight aria-hidden="true" className="sprawdzenie-strzalka size-6" />
      </span>
      <span className="mt-2 block text-lg leading-snug">{opis}</span>
      <span className="sr-only">Otwiera się w nowej karcie</span>
    </span>
  );
}

export function ONas() {
  return (
    <>
      <HistoriaFirmy />

      <section aria-labelledby="zlecenia-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl bg-zielony-ciemny py-11 text-white sm:py-20 lg:py-24">
          <div className="wrap">
            <div className="grid gap-5 lg:grid-cols-2 lg:gap-16">
              <h2 id="zlecenia-h2" className="naglowek-sekcji">
                Pracujemy dla rodzin i&nbsp;dla instytucji
              </h2>
              <p className="text-lg text-na-zielonym lg:self-end">
                Dzwonią do nas rodziny, właściciele mieszkań i&nbsp;wspólnoty. Instytucje zamawiają u&nbsp;nas
                takie prace:
              </p>
            </div>
            <Zleceniodawcy />
          </div>
        </div>
      </section>

      <section aria-labelledby="sprawdz-h2" className="jasna pt-12 sm:pt-20 lg:pt-28">
        <div className="wrap">
          <h2 id="sprawdz-h2" className="naglowek-sekcji">
            Sprawdź nas, zanim zadzwonisz
          </h2>
          <ul className="sprawdzenia mt-7 lg:mt-12">
            <li>
              <a href={firma.fixlyUrl} target="_blank" rel="noopener" className="sprawdzenie bg-czern text-white">
                <span className="flex flex-wrap items-end gap-x-6 gap-y-3">
                  <span className="sprawdzenie-liczba liczby">{firma.fixlyOcena}</span>
                  <span className="flex gap-1 lg:pb-1" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="size-6 fill-tlo text-tlo lg:size-7" />
                    ))}
                  </span>
                </span>
                <span className="block">
                  <span className="block max-w-[560px] text-[22px] leading-snug text-pretty lg:text-[28px]">
                    „{opinia.tresc}”
                  </span>
                  <span className="mt-3 block text-na-czarnym">
                    {opinia.autor}, {opinia.miasto}
                  </span>
                </span>
                <Podpis
                  nazwa="Opinie na Fixly"
                  opis={`Średnia z\u00a0${firma.fixlyOpinie} opinii. Na profilu przeczytasz wszystkie.`}
                />
              </a>
            </li>
            {rejestry.map((r) => (
              <li key={r.nazwa}>
                <a href={r.href} target="_blank" rel="noopener" className={`sprawdzenie ${r.kolor}`}>
                  <span className="sprawdzenie-liczba liczby">{r.liczba}</span>
                  <Podpis nazwa={r.nazwa} opis={r.opis} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaktyOFirmie />

      <section aria-labelledby="pytania-h2" className="jasna py-12 sm:py-20 lg:py-28">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 id="pytania-h2" className="naglowek-sekcji">
            Pytania o&nbsp;naszą firmę
          </h2>
          <ListaPytan lista={pytania} />
        </div>
      </section>

      <Kontakt />
    </>
  );
}
