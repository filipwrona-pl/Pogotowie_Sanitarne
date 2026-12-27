import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { firma } from "@/lib/dane";
import { administrator, aktualizacja, rozdzialy, skrot, type Blok } from "@/lib/polityka";
import { bezSierot } from "@/lib/tekst";
import { Okruszki } from "@/podstrony/Czesci";
import { PrzyciskOdslon } from "./PrzyciskOdslon";
import { SpisTresci } from "./SpisTresci";
import { UstawieniaStatystyk } from "./Zgoda";

const spis = rozdzialy.map(({ id, tytul }) => ({ id, tytul: bezSierot(tytul) }));

// „art. 6 ust. 1 lit. b” i liczby z jednostką nie łamią się między linijkami.
const zlacz = (tekst: string) =>
  bezSierot(tekst.replace(/(art\.|ust\.|lit\.) /g, "$1\u00a0").replace(/(\d) (?=(?:ust|lat|dni|minut|mies))/g, "$1\u00a0"));

const LINKI =
  "[&_a]:font-semibold [&_a]:text-zielony-ciemny [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4 [&_a:hover]:decoration-2";

function Tresc({ blok }: { blok: Blok }) {
  if (blok.typ === "tekst") return <p className="max-w-[640px]">{zeZnacznikami(zlacz(blok.tekst))}</p>;
  if (blok.typ === "podtytul") {
    return <h3 className="pt-4 text-[22px] leading-tight lg:pt-6 lg:text-[28px]">{bezSierot(blok.tekst)}</h3>;
  }
  if (blok.typ === "lista") {
    return (
      <ul className="max-w-[640px] list-disc space-y-3 pl-5 marker:text-zielony-ciemny">
        {blok.punkty.map((p) => (
          <li key={p}>{zeZnacznikami(zlacz(p))}</li>
        ))}
      </ul>
    );
  }
  if (blok.typ === "dane") {
    return (
      <address className="rounded-xl border border-linia-2 bg-karta p-5 not-italic sm:p-7">
        <span className="block text-[22px] leading-tight font-semibold">{bezSierot(administrator.nazwa)}</span>
        <span className="mt-2 block text-tekst-2">{bezSierot(administrator.adres)}</span>
        <span className="liczby block text-tekst-2">
          NIP {administrator.nip}, REGON {administrator.regon}
        </span>
        <span className="mt-3 flex flex-wrap gap-x-6">
          <a href={`mailto:${firma.email}`} className="inline-flex min-h-11 items-center break-all">
            {firma.email}
          </a>
          <a href="tel:+48322309234" className="liczby inline-flex min-h-11 items-center">
            {firma.biuro[0]}
          </a>
        </span>
      </address>
    );
  }
  if (blok.typ === "zgoda") return <UstawieniaStatystyk className="zgoda-przycisk" />;
  if (blok.typ === "ramka") {
    return (
      <section aria-labelledby={blok.id} className="rounded-xl bg-zielony-ciemny p-6 text-white [--obwodka:#fff] sm:p-8">
        <h3 id={blok.id} className="scroll-mt-28 text-[22px] leading-tight lg:text-[28px]">
          {blok.naglowek}
        </h3>
        <p className="mt-3 max-w-[600px]">{zeZnacznikami(zlacz(blok.tekst))}</p>
      </section>
    );
  }
  return (
    <dl className="border-b border-linia-2">
      {blok.wiersze.map((w) => (
        <div key={w.nazwa} className="grid gap-x-10 gap-y-2 border-t border-linia-2 py-5 md:grid-cols-[210px_minmax(0,1fr)] lg:py-6">
          <dt className="text-lg leading-snug font-semibold md:pt-[3px]">{bezSierot(w.nazwa)}</dt>
          <dd>
            <p>{zlacz(w.tekst)}</p>
            {w.pola?.map(([etykieta, wartosc]) => (
              <p key={etykieta} className="mt-3 text-tekst-2">
                <span className="font-semibold text-czern">{etykieta}:</span> {zlacz(wartosc)}
              </p>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Polityka() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="rounded-2xl bg-zielony-ciemny text-white [--obwodka:#fff]">
          <div className="wrap pt-4 pb-10 sm:pt-10 sm:pb-14 lg:pb-16">
            <Okruszki nazwa="Polityka prywatności" className="text-na-zielonym [&_a]:text-white" />
            <h1 id="h1" className="polityka-tytul">
              Polityka <br />
              prywatności
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-10">
              <PrzyciskOdslon href={firma.telefonHref} className="w-full sm:w-auto">
                Zadzwoń: <span className="liczby">{firma.telefon}</span>
              </PrzyciskOdslon>
              <p className="text-na-zielonym">
                Aktualna od <time dateTime={aktualizacja.data}>{aktualizacja.opis}</time>
              </p>
            </div>
            <h2 className="sr-only">Najważniejsze informacje</h2>
            <ul className="mt-10 grid gap-x-10 md:grid-cols-3 lg:mt-16">
              {skrot.map(([nazwa, tekst]) => (
                <li key={nazwa} className="border-t border-white/20 py-5 md:pb-0">
                  <h3 className="text-[22px] leading-tight">{nazwa}</h3>
                  <p className="mt-2 text-lg text-na-zielonym">{bezSierot(tekst)}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="wrap py-10 sm:py-16 lg:grid lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16 lg:py-24 xl:gap-28">
        <aside aria-label="Spis treści" className="max-lg:hidden">
          <div className="sticky top-28">
            <SpisTresci rozdzialy={spis} naglowek="Na tej stronie" />
          </div>
        </aside>

        <details className="polityka-spis mb-10 rounded-xl border border-linia-2 bg-karta lg:hidden">
          <summary className="flex min-h-14 cursor-pointer items-center px-5 font-semibold">Spis treści</summary>
          <ul className="px-5 pb-3">
            {spis.map((r) => (
              <li key={r.id} className="border-t border-linia">
                <a href={`#${r.id}`} className="flex min-h-11 items-center py-2 text-zielony-ciemny">
                  {r.tytul}
                </a>
              </li>
            ))}
          </ul>
        </details>

        <div className={`space-y-14 lg:space-y-20 ${LINKI} [&_section_section_a]:text-white`} data-bez-pojaw>
          {rozdzialy.map((r) => (
            <section key={r.id} aria-labelledby={`${r.id}-h2`} id={r.id} className="scroll-mt-28">
              <h2 id={`${r.id}-h2`} className="text-[28px] leading-[1.1] sm:text-[36px] lg:text-[44px]">
                {bezSierot(r.tytul)}
              </h2>
              <div className="mt-5 space-y-5 text-lg leading-relaxed lg:mt-7">
                {r.bloki.map((b, i) => (
                  <Tresc key={i} blok={b} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
