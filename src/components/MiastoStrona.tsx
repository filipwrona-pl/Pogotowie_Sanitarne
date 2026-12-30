import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import { Fragment, type ReactNode } from "react";
import Image from "@/components/Zdjecie";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { KontaktHero } from "@/components/KontaktHero";
import { auta } from "@/lib/auta";
import { firma, grupyUslug, miasta } from "@/lib/dane";
import { podstronyMiast, type PodstronaMiasta } from "@/lib/podstronyMiast";
import { bezSierot } from "@/lib/tekst";
import { LINKI_ZIELONE as LINKI, OkoliceMiasta, OpiniaHero, OpinieGrupy } from "@/podstrony/CzesciGrup";
import { trescMiast, uslugiMiasta } from "@/podstrony/miasta";
import { zeZnacznikami } from "./artykuly/Czesci";
import { Kontakt } from "./Kontakt";
import { PrzyciskOdslon } from "./PrzyciskOdslon";
import { ListaPytan } from "./Pytania";

const nazwyUslug = new Map(grupyUslug.flatMap((g) => g.uslugi.map((u) => [u.slug, u.nazwa] as const)));

function Wstep({ tekst }: { tekst: string }) {
  return (
    <>
      <p className="mt-4 max-w-[500px] text-na-zielonym sm:text-lg sm:mt-6 xl:text-[22px] xl:leading-normal">
        {bezSierot(tekst)}
      </p>
      <KontaktHero ciemne className="mt-5 sm:mt-8" />
    </>
  );
}

// Wspólny szkielet podstron miast. `children` to sekcja, którą ma tylko dane miasto.
// `rysunek` to symbol miasta na pierwszym ekranie: wysoki stoi obok tekstu, szeroki (`panorama`) pod nim.
// `uslugi` zastępuje sekcję czterech głównych usług, gdy miasto ma jej własny układ.
// `dzielnice` to własna sekcja miasta o dojeździe.
export function MiastoStrona({
  m,
  rysunek,
  panorama = false,
  uslugi,
  dzielnice,
  children,
}: {
  m: PodstronaMiasta;
  rysunek: ReactNode;
  panorama?: boolean;
  uslugi?: ReactNode;
  dzielnice: ReactNode;
  children: ReactNode;
}) {
  const inneMiasta = [...podstronyMiast, ...miasta.filter((x) => x.slug === "cala-polska")].filter(
    (x) => x.slug !== m.slug,
  );
  const auto = auta[m.slug];
  const tresc = trescMiast[m.slug];
  const czteryUslugi = uslugiMiasta(m.slug);
  const opinia = (
    <OpiniaHero o={tresc.start} ciemne className="mt-4 max-w-[500px] border-t border-white/20 pt-5 sm:mt-6 sm:pt-6" />
  );

  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="hero-kolej relative isolate overflow-clip rounded-2xl bg-zielony-ciemny text-white">
          <div
            className={`wrap hero-rozpusc relative z-10 ${panorama ? "pt-4 sm:pt-10 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16" : "pointer-events-none lg:flex lg:min-h-[min(760px,calc(100svh-132px))] lg:items-center"}`}
          >
            <div
              className={
                panorama ? "hero-rozpusc" : "hero-rozpusc pointer-events-auto pt-4 sm:pt-10 lg:w-[54%] lg:py-14"
              }
            >
              <nav aria-label="Ścieżka" className="text-na-zielonym">
                <Link href="/" className="group inline-flex min-h-11 items-center font-semibold text-white">
                  <span className="podkreslenie">Strona główna</span>
                </Link>
                <span aria-hidden="true" className="mx-2">
                  /
                </span>
                <span aria-current="page">{m.nazwa}</span>
              </nav>
              <h1
                id="h1"
                className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-4 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
              >
                {bezSierot(m.h1)}
              </h1>
              {panorama ? null : (
                <>
                  <Wstep tekst={m.wstep} />
                  {opinia}
                </>
              )}
            </div>
            {panorama ? (
              <>
                <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-[60px]">
                  <Wstep tekst={m.wstep} />
                </div>
                <div className="hero-rozpusc lg:col-start-1 lg:row-start-2">{opinia}</div>
              </>
            ) : null}
          </div>
          {rysunek}
        </div>
      </section>

      {uslugi ?? (
        <section aria-labelledby="uslugi-h2" className="jasna py-11 sm:py-20 lg:py-28">
          <div className="wrap">
            <h2 id="uslugi-h2" className="naglowek-sekcji max-w-[820px]">
              {bezSierot(czteryUslugi.naglowek)}
            </h2>
            <div className="mt-8 grid gap-5 sm:gap-10 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
              <div className="zdjecie-zoom relative overflow-hidden rounded-xl max-lg:aspect-[16/10] lg:min-h-[460px]">
                <Image
                  src={auto.zdjecie}
                  alt="Auto Pogotowia Sanitarnego"
                  fill
                  sizes="(min-width: 1280px) 572px, (min-width: 1024px) 72vw, 95vw"
                  placeholder="blur"
                  className="object-cover"
                  style={{ objectPosition: m.slug === "wroclaw" ? "0 50%" : auto.kadr }}
                />
              </div>
              <JednoOtwarte start="0" tag="ul" className="zwijane grid gap-x-10 sm:grid-cols-2 lg:gap-y-6">
                {czteryUslugi.lista.map(({ nazwa, href, opis }, i) => (
                  <li key={href} className="border-t border-linia-2 py-5 lg:pb-0">
                    <Zwijany
                      nr={i}
                      className="text-[22px] leading-tight"
                      tytul={
                        <a href={href} className="group inline-flex items-center gap-2 text-zielony-ciemny sm:min-h-11">
                          <span>
                            <span className="podkreslenie">{bezSierot(nazwa)}</span>
                          </span>
                          <ArrowRight aria-hidden="true" className="strzalka size-5 shrink-0 max-sm:hidden" />
                        </a>
                      }
                    >
                      <p className={`mt-2 text-tekst-2 sm:text-lg ${LINKI}`}>{zeZnacznikami(opis)}</p>
                    </Zwijany>
                  </li>
                ))}
              </JednoOtwarte>
            </div>
          </div>
        </section>
      )}

      {tresc.opinie ? <OpinieGrupy {...tresc.opinie} className="pb-3 sm:pb-4" /> : null}

      {children}

      {dzielnice}

      {tresc.okolice ? <OkoliceMiasta {...tresc.okolice} bezDolu /> : null}

      <section aria-labelledby="inne-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap">
          <div className="grid gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="max-w-[500px] space-y-3 sm:space-y-4 sm:text-lg text-tekst-2">
              <h2 id="inne-h2" className="naglowek-sekcji mb-5 text-czern sm:mb-6">
                {bezSierot(m.inne.naglowek)}
              </h2>
              <p>{bezSierot(m.okolice.tekst)}</p>
              {m.okolice.biuro ? <p>{bezSierot(m.okolice.biuro)}</p> : null}
              <p>
                Pracujemy też tutaj:{" "}
                {inneMiasta.map((x, i) => (
                  <Fragment key={x.slug}>
                    {i ? " " : ""}
                    <span className="whitespace-nowrap">
                      <a
                        href={`/${x.slug}`}
                        className="inline-block py-2 font-semibold whitespace-nowrap text-zielony-ciemny underline decoration-1 underline-offset-4 hover:decoration-2"
                      >
                        {x.nazwa}
                      </a>
                      {i < inneMiasta.length - 1 ? "," : "."}
                    </span>
                  </Fragment>
                ))}
              </p>
            </div>
            <div>
              <ul className="max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4 max-sm:leading-tight sm:text-[22px]">
                {m.inne.slugi.map((s) => (
                  <li key={s} className="border-t border-linia-2 py-2 max-sm:py-1 sm:last:border-b">
                    <a
                      href={`/${s}`}
                      className="group inline-flex min-h-11 items-center font-semibold text-zielony-ciemny"
                    >
                      <span className="podkreslenie">{nazwyUslug.get(s)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="pytania-h2" className="wrap">
        <div className="border-t border-linia-2 py-11 sm:py-20 lg:py-28">
          <div className="grid gap-8 lg:min-h-[540px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
            <div className="flex flex-col items-start gap-6 lg:gap-10">
              <div className="flex-1">
                <h2 id="pytania-h2" className="naglowek-sekcji lg:sticky lg:top-28">
                  {bezSierot(m.pytania.naglowek)}
                </h2>
              </div>
              <PrzyciskOdslon href={firma.telefonHref} className="max-md:hidden!">
                Zadzwoń: <span className="liczby">{firma.telefon}</span>
              </PrzyciskOdslon>
            </div>
            <div>
              <ListaPytan lista={m.pytania.lista} />
            </div>
          </div>
        </div>
      </section>

      <Kontakt />
    </>
  );
}
