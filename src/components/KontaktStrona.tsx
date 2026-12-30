import Image from "@/components/Zdjecie";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { naMiejsce } from "@/lib/naKadr";
import { Okruszki } from "@/podstrony/Czesci";
import { auta } from "@/lib/auta";
import { firma, miasta, pytaniaKontakt } from "@/lib/dane";
import { Dzialy } from "./Dzialy";
import { Formularz } from "./Formularz";
import { FiltrPlynu, Kopiuj } from "./Kopiuj";
import { OcenaFixly } from "./OcenaFixly";
import { ListaPytan } from "./Pytania";

const glowneUslugi = [
  ["Sprzątanie po zgonie", "/sprzatanie-po-zgonie"],
  ["Sprzątanie po zalaniu", "/sprzatanie-po-zalaniu"],
  ["Sprzątanie po pożarze", "/sprzatanie-po-pozarze"],
  ["Sprzątanie z ubezpieczenia", "/sprzatanie-z-ubezpieczenia"],
] as const;

export function KontaktStrona() {
  return (
    <>
      <FiltrPlynu />

      {/* Hasło pod H1 rozsuwa się i odsłania numer, a pod nim e-maile (.rozsun w globals.css). Formularz stoi od początku. */}
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="rounded-2xl bg-zielony-ciemny text-white">
          <div className="wrap grid gap-x-16 gap-y-8 pt-8 pb-10 sm:py-14 lg:min-h-[calc(100svh-132px)] lg:grid-cols-2 lg:grid-rows-[auto_auto] lg:content-center lg:py-14">
            <div>
              <Okruszki nazwa="Kontakt" className="mb-1 text-sm text-na-zielonym sm:mb-3 sm:text-base" />
              <h1 id="h1" className="mb-3 text-[min(18px,4.8vw)] leading-tight sm:mb-4 sm:text-[28px] lg:text-[22px] xl:text-[28px]">
                Kontakt z&nbsp;Pogotowiem Sanitarnym
              </h1>
              <div className="rozsun">
                <p className="contents">
                  <span className="rozsun-gora">Zadzwoń</span> <span className="rozsun-dol">albo napisz</span>
                </p>
                <div data-hero-kontakt className="rozsun-srodek">
                  <div className="flex items-center gap-3">
                    <PrzyciskOdslon href={firma.telefonHref} className="odslon-duzy">
                      <span className="liczby">{firma.telefon}</span>
                    </PrzyciskOdslon>
                    <span className="max-sm:hidden">
                      <Kopiuj wartosc={firma.telefon} podpowiedz="Kopiuj numer" className="plyn-duzy" />
                    </span>
                  </div>
                  <p className="mt-2 text-na-zielonym">{firma.godziny}</p>
                  <OcenaFixly className="-mt-2 text-na-zielonym" />
                </div>
                {/* Na telefonie jeden adres, żeby formularz zaczynał się na pierwszym ekranie. */}
                <ul className="rozsun-dol-tresc">
                  {[firma.email, firma.emailOferty].map((e, i) => (
                    <li key={e} className={`flex items-center gap-1.5 ${i ? "max-sm:hidden" : ""}`}>
                      <a
                        href={`mailto:${e}`}
                        className="group inline-flex min-h-11 items-center text-lg font-semibold whitespace-nowrap sm:text-[22px]"
                      >
                        <span className="podkreslenie">{e}</span>
                      </a>
                      <span className="max-sm:hidden">
                        <Kopiuj wartosc={e} podpowiedz="Kopiuj e-mail" className={i ? "plyn-w-dol" : ""} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div id="kontakt" className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <Formularz naglowek="h2" />
            </div>

            <p className="max-w-[500px] text-lg text-na-zielonym lg:self-end">
              Sprzątamy po zgonie, zalaniu i&nbsp;pożarze, także z&nbsp;ubezpieczenia. Przyjeżdżamy do Gliwic,
              Katowic, Wrocławia, Zakopanego i&nbsp;okolic.
            </p>
          </div>
        </div>
      </section>

      <Dzialy />

      {/* Miasta na całą szerokość, po prawej adresy (.miasta w globals.css) */}
      <section aria-labelledby="dojazd-h2" className="px-3 sm:px-4">
        <div className="overflow-clip rounded-2xl bg-zielony-ciemny py-14 text-tlo sm:py-20 lg:py-24">
          <div className="wrap">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
              <div>
                <h2 id="dojazd-h2" className="naglowek-sekcji">
                  Dokąd przyjeżdżamy
                </h2>
                <p className="mt-4 text-lg text-na-zielonym">Biura nie przyjmują wizyt, przyjeżdżamy do klienta.</p>
              </div>
              <ul className="flex flex-wrap gap-x-6 lg:justify-end">
                {glowneUslugi.map(([nazwa, href]) => (
                  <li key={href}>
                    <a href={href} className="group inline-flex min-h-11 items-center font-semibold text-na-zielonym">
                      <span className="podkreslenie">{nazwa}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="miasta mt-8 lg:mt-12">
              {miasta.map((m) => {
                const biuro = firma.biura.find((b) => b.miasto.endsWith(m.nazwa));
                const auto = auta[m.slug];
                return (
                  <li key={m.slug}>
                    <a href={`/${m.slug}`} className="miasto">
                      <h3 className="miasto-nazwa">
                        {m.nazwa}
                        {m.slug === "cala-polska" ? null : <span className="miasto-okolice"> i&nbsp;okolice</span>}
                      </h3>
                      <span aria-hidden="true" className="miasto-auto">
                        <Image src={auto.zdjecie} alt="" fill sizes={`${naMiejsce(auto.zdjecie, 250, 188)}px`} placeholder="blur" className="object-cover" style={{ objectPosition: auto.kadr }} />
                      </span>
                      <span className="miasto-adres">
                        {biuro ? (
                          <>
                            {biuro.ulica}
                            <br />
                            {biuro.miasto}
                          </>
                        ) : (
                          m.slug === "cala-polska" ? m.opis : "Przyjeżdżamy do klienta"
                        )}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Nagłówek jedzie razem z ekranem, aż dojdzie do przycisku telefonu. */}
      <section aria-labelledby="przed-h2" className="py-14 sm:py-20 lg:py-28">
        <div>
          <div className="wrap grid gap-10 lg:min-h-[770px] xl:min-h-[718px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
            <div className="flex flex-col items-start gap-6 lg:gap-10">
              <div className="flex-1">
                <div className="lg:sticky lg:top-28">
                  <h2 id="przed-h2" className="naglowek-sekcji">
                    Pytania o&nbsp;kontakt i&nbsp;formularz
                  </h2>
                  <p className="mt-4 max-w-[420px] text-lg text-tekst-2">
                    O&nbsp;wszystko inne zapytaj przez telefon.
                  </p>
                </div>
              </div>
              <PrzyciskOdslon href={firma.telefonHref} className="w-full sm:w-auto">
                Zadzwoń: <span className="liczby">{firma.telefon}</span>
              </PrzyciskOdslon>
            </div>
            <div>
              <ListaPytan lista={pytaniaKontakt} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
