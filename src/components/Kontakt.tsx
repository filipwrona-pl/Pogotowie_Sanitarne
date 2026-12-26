import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma } from "@/lib/dane";
import { Formularz } from "./Formularz";
import { FiltrPlynu, Kopiuj } from "./Kopiuj";

export function Kontakt({ sytuacja }: { sytuacja?: string }) {
  return (
    <section
      aria-labelledby="kontakt-h2"
      className="px-3 pt-3 pb-10 sm:px-4 sm:pb-16 sm:pt-4 lg:pb-24"
    >
      <div className="relative overflow-hidden rounded-2xl bg-czern pt-14 pb-10 sm:pt-20 sm:pb-16 text-tlo lg:pt-28 lg:pb-20">
        <FiltrPlynu />
        <div className="wrap relative grid grid-cols-[minmax(0,1fr)] gap-8 sm:gap-12 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-16">
          <div>
            <h2
              id="kontakt-h2"
              className="naglowek-sekcji"
            >
              Zadzwoń albo zostaw numer
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
              <PrzyciskOdslon
                href={firma.telefonHref}
                className="w-full sm:w-auto"
              >
                Zadzwoń: <span className="liczby">{firma.telefon}</span>
              </PrzyciskOdslon>
              {/* Ukrywa opakowanie, bo .plyn ma własne display. */}
              <span className="max-sm:hidden">
                <Kopiuj wartosc={firma.telefon} podpowiedz="Kopiuj numer" className="plyn-duzy" />
              </span>
            </div>
            <p className="mt-3 text-sm text-na-czarnym">
              Telefon alarmowy, {firma.godziny.toLowerCase()}
            </p>
          </div>
          <div id="kontakt" className="scroll-mt-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:scroll-mt-32">
            <Formularz sytuacja={sytuacja} />
          </div>
          <dl className="grid gap-x-10 gap-y-3 border-t border-linia-czarna pt-6 sm:gap-y-6 sm:pt-8 sm:grid-cols-[auto_1fr] lg:gap-x-6 lg:self-end xl:gap-x-10">
            <div>
              <dt className="font-semibold text-zielony-na-czarnym">
                Biuro obsługi klienta
              </dt>
              <dd className="mt-1 max-sm:flex max-sm:flex-wrap max-sm:gap-x-4">
                {firma.biuro.map((n, i) => (
                  <span key={n} className="flex min-h-11 items-center gap-1.5">
                    <a
                      href={`tel:+48${n.replace(/\s/g, "")}`}
                      className="liczby group inline-flex min-h-11 items-center font-semibold whitespace-nowrap text-tlo"
                    >
                      <span className="podkreslenie">{n}</span>
                    </a>
                    <Kopiuj wartosc={n} podpowiedz="Kopiuj numer" className={i ? "plyn-w-dol" : ""} />
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zielony-na-czarnym">
                E-mail
              </dt>
              <dd className="mt-1">
                {[firma.email, firma.emailOferty].map((e, i) => (
                  <span key={e} className="flex min-h-11 items-center gap-1.5">
                    <a
                      href={`mailto:${e}`}
                      className="group inline-flex min-h-11 items-center font-semibold whitespace-nowrap text-tlo"
                    >
                      <span className="podkreslenie">{e}</span>
                    </a>
                    <Kopiuj wartosc={e} podpowiedz="Kopiuj e-mail" className={i ? "plyn-w-dol" : ""} />
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="border-t border-linia-czarna pt-6 sm:pt-10 lg:col-span-2">
            <p className="text-lg font-semibold text-tlo">
              Biura nie przyjmują wizyt, przyjeżdżamy do klienta.
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 sm:mt-6 sm:grid-cols-3 sm:gap-6">
              {firma.biura.map((b) => (
                <li key={b.nazwa} className="max-sm:last:col-span-2">
                  <p className="font-semibold text-zielony-na-czarnym">{b.nazwa}</p>
                  <address className="mt-1 not-italic text-tlo">
                    {b.ulica}
                    <br />
                    {b.miasto}
                  </address>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
