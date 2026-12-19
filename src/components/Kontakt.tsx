import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma } from "@/lib/dane";
import { Formularz } from "./Formularz";
import { FiltrPlynu, Kopiuj } from "./Kopiuj";

export function Kontakt() {
  return (
    <section
      id="kontakt"
      aria-labelledby="kontakt-h2"
      className="px-3 pt-3 pb-16 sm:px-4 sm:pt-4 lg:pb-24"
    >
      <div className="relative overflow-hidden rounded-2xl bg-czern pt-20 pb-16 text-tlo lg:pt-28 lg:pb-20">
        <FiltrPlynu />
        <div className="wrap relative grid gap-12 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-16">
          <div>
            <h2
              id="kontakt-h2"
              className="naglowek-sekcji"
            >
              Zadzwoń albo zostaw numer
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-3">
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
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <Formularz />
          </div>
          <dl className="grid gap-x-10 gap-y-6 border-t border-linia-czarna pt-8 sm:grid-cols-[auto_1fr] lg:gap-x-6 lg:self-end xl:gap-x-10">
            <div>
              <dt className="font-semibold text-zielony-na-czarnym">
                Biuro obsługi klienta
              </dt>
              <dd className="mt-1">
                {firma.biuro.map((n) => (
                  <span key={n} className="flex min-h-11 items-center gap-1.5">
                    <a
                      href={`tel:+48${n.replace(/\s/g, "")}`}
                      className="liczby group inline-flex min-h-11 items-center font-semibold whitespace-nowrap text-tlo"
                    >
                      <span className="podkreslenie">{n}</span>
                    </a>
                    <Kopiuj wartosc={n} podpowiedz="Kopiuj numer" />
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zielony-na-czarnym">
                E-mail
              </dt>
              <dd className="mt-1">
                {[firma.email, firma.emailOferty].map((e) => (
                  <span key={e} className="flex min-h-11 items-center gap-1.5">
                    <a
                      href={`mailto:${e}`}
                      className="group inline-flex min-h-11 items-center font-semibold whitespace-nowrap text-tlo"
                    >
                      <span className="podkreslenie">{e}</span>
                    </a>
                    <Kopiuj wartosc={e} podpowiedz="Kopiuj e-mail" />
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="border-t border-linia-czarna pt-10 lg:col-span-2">
            <p className="text-lg font-semibold text-tlo">
              Biura nie przyjmują wizyt, przyjeżdżamy do klienta.
            </p>
            <ul className="mt-6 grid gap-6 sm:grid-cols-3">
              {firma.biura.map((b) => (
                <li key={b.nazwa}>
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
