import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { DwieCzesci } from "@/components/DwieCzesci";
import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import { firma, grupyUslug, opinie, opinieStarsze } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";

// Części wspólne stron grup i usług: opisy usług, opinie, dłuższy tekst i miasta. Treść podaje każda strona osobno.

export type Opinia = (typeof opinie)[number];

export function opinia(autor: string, miasto: string): Opinia {
  const o = [...opinie, ...opinieStarsze].find((x) => x.autor === autor && x.miasto === miasto);
  if (!o) throw new Error(`Brak opinii: ${autor}, ${miasto}`);
  return o;
}

const nazwaUslugi = (slug: string) => grupyUslug.flatMap((g) => g.uslugi).find((u) => u.slug === slug)?.nazwa ?? slug;

const LINKI = "[&_p_a]:font-semibold [&_p_a]:underline [&_p_a]:decoration-1 [&_p_a]:underline-offset-4 [&_p_a:hover]:decoration-2";

export const LINKI_ZIELONE =
  "[&_a]:font-semibold [&_a]:text-zielony-ciemny [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4 [&_a:hover]:decoration-2";

type Opis = [slug: string, tekst: string];

// Siatka po dwie usługi albo wiersze: nazwa po lewej, opis po prawej.
export function OpisyUslug({
  naglowek,
  wstep,
  opisy,
  uklad = "siatka",
}: {
  naglowek: string;
  wstep: string;
  opisy: Opis[];
  uklad?: "siatka" | "wiersze";
}) {
  const wiersze = uklad === "wiersze";
  return (
    <section aria-labelledby="uslugi-h2" className={`jasna wrap py-11 sm:py-20 lg:py-28 ${LINKI}`}>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <h2 id="uslugi-h2" className="naglowek-sekcji">
          <DwieCzesci tekst={naglowek} />
        </h2>
        <p className="text-lg text-tekst-2">{zeZnacznikami(wstep)}</p>
      </div>
      <JednoOtwarte
        start="0"
        tag="ul"
        className={`zwijane ${wiersze ? "mt-8 border-b border-linia-2 lg:mt-14" : "mt-8 grid gap-x-16 md:grid-cols-2 lg:mt-14"}`}
      >
        {opisy.map(([slug, tekst], i) => (
          <li
            key={slug}
            className={`border-t border-linia-2 py-6 lg:py-8 ${wiersze ? "grid gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16" : ""}`}
          >
            <Zwijany
              nr={i}
              className="text-[22px] leading-tight lg:text-[28px]"
              tytul={
                <Link href={`/${slug}`} className="group inline-flex items-center gap-2 text-zielony-ciemny sm:min-h-11">
                  <span className="podkreslenie">{bezSierot(nazwaUslugi(slug))}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 max-sm:hidden lg:size-6"
                  />
                </Link>
              }
            >
              <p className={`text-tekst-2 sm:text-lg ${wiersze ? "" : "mt-2 lg:mt-3"}`}>{zeZnacznikami(tekst)}</p>
              <Link href={`/${slug}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-zielony-ciemny sm:hidden">
                <span>
                  Zobacz szczegóły<span className="sr-only">: {nazwaUslugi(slug)}</span>
                </span>
                <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
              </Link>
            </Zwijany>
          </li>
        ))}
      </JednoOtwarte>
    </section>
  );
}

const podpis = (o: Opinia) => `, ${o.miasto}. ${o.usluga}, ${o.data}`;

type Tlo = "jasne" | "zielen" | "czern";

const TLO: Record<Tlo, { wyspa: string; drobne: string; mocne: string; linia: string }> = {
  jasne: { wyspa: "", drobne: "text-tekst-2", mocne: "text-czern", linia: "border-linia-2" },
  zielen: {
    wyspa: "rounded-2xl wyspa-zielen py-11 sm:py-20 lg:py-24",
    drobne: "text-na-zielonym",
    mocne: "text-white",
    linia: "border-white/20",
  },
  czern: {
    wyspa: "rounded-2xl wyspa-czern py-11 sm:py-20 lg:py-24",
    drobne: "text-na-czarnym",
    mocne: "text-tlo",
    linia: "border-linia-czarna",
  },
};

// Na jasnym tle odstępy sąsiednich sekcji by się dodawały, więc jedną krawędź można pominąć.
type Odstepy = { bezGory?: boolean; bezDolu?: boolean };
const odstepy = ({ bezGory, bezDolu }: Odstepy) =>
  `${bezGory ? "" : "pt-11 sm:pt-20 lg:pt-28"} ${bezDolu ? "" : "pb-11 sm:pb-20 lg:pb-28"}`;

// Sekcja na wyspie albo wprost na tle strony.
function Rama({ id, tlo, children, className = "", ...o }: { id: string; tlo: Tlo; children: ReactNode; className?: string } & Odstepy) {
  return tlo === "jasne" ? (
    <section aria-labelledby={id} className={`jasna wrap ${odstepy(o)} ${className}`}>
      {children}
    </section>
  ) : (
    <section aria-labelledby={id} className={`px-3 sm:px-4 ${className}`}>
      <div className={TLO[tlo].wyspa}>
        <div className="wrap">{children}</div>
      </div>
    </section>
  );
}

export type TrescOpinii = {
  naglowek: string;
  duza: Opinia;
  male: Opinia[];
  tlo?: Tlo;
  uklad?: "obok" | "szeroki";
} & Odstepy;

// Ocena jedną linijką, obok niej liczba opinii z linkiem do profilu.
function Ocena({ className = "" }: { className?: string }) {
  return (
    <a
      href={firma.fixlyUrl}
      target="_blank"
      rel="noopener"
      className={`ocena-fixly group inline-flex min-h-11 items-center gap-2 text-lg font-semibold ${className}`}
    >
      <Star aria-hidden="true" className="size-5 shrink-0 fill-current" />
      <span className="podkreslenie">
        <span className="liczby">{firma.fixlyOcena}</span> na Fixly, {firma.fixlyOpinie}&nbsp;opinii
      </span>
    </a>
  );
}

// Najmocniejsza opinia i niżej pozostałe. Układ „obok” stawia cytat przy nagłówku, „szeroki” pod nim.
export function OpinieGrupy({ naglowek, duza, male, tlo = "czern", uklad = "obok", className, children, ...o }: TrescOpinii & { className?: string; children?: ReactNode }) {
  const k = TLO[tlo];
  const szeroki = uklad === "szeroki";
  return (
    <Rama id="opinie-h2" tlo={tlo} className={className} {...o}>
      <div className={szeroki ? "" : "grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"}>
        <div className={szeroki ? "lg:flex lg:items-end lg:justify-between lg:gap-16" : ""}>
          <h2 id="opinie-h2" className="naglowek-sekcji">
            <DwieCzesci tekst={naglowek} />
          </h2>
          <Ocena className={`mt-3 shrink-0 ${szeroki ? "lg:mt-0" : "lg:mt-5"} ${k.mocne}`} />
        </div>
        <figure className={szeroki ? `mt-8 border-t pt-8 lg:mt-12 lg:pt-12 ${k.linia}` : ""}>
          <blockquote className="font-display text-[22px] leading-[1.25] font-extrabold tracking-[-0.02em] text-pretty sm:text-[36px] xl:text-[44px] xl:leading-[1.15]">
            {bezSierot(`„${duza.tresc}”`)}
          </blockquote>
          <figcaption className={`mt-3 sm:mt-6 sm:text-lg ${k.drobne}`}>
            <span className={`font-semibold ${k.mocne}`}>{duza.autor}</span>
            {podpis(duza)}
          </figcaption>
        </figure>
      </div>
      {male.length > 0 && (
        <ul className={`mt-8 grid gap-x-10 sm:mt-10 lg:mt-16 ${["", "", "md:grid-cols-2"][male.length] ?? "md:grid-cols-3"}`}>
          {male.map((m) => (
            <li key={m.autor + m.miasto} className={`border-t py-4 sm:py-6 md:pb-0 ${k.linia}`}>
              <figure>
                <blockquote className="sm:text-lg">{bezSierot(`„${m.tresc}”`)}</blockquote>
                <figcaption className={`mt-1 max-sm:text-sm sm:mt-3 ${k.drobne}`}>
                  <span className={`font-semibold ${k.mocne}`}>{m.autor}</span>
                  {podpis(m)}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
      {children}
      <p className={`mt-4 md:mt-10 ${k.drobne}`}>
        Opinie przepisaliśmy z&nbsp;Fixly bez zmian.
      </p>
    </Rama>
  );
}

// Jedna opinia wtopiona w sekcję, na przykład obok zdjęcia.
export function Cytat({ o, ciemne = false, className = "" }: { o: Opinia; ciemne?: boolean; className?: string }) {
  return (
    <figure className={`border-t pt-5 ${ciemne ? "border-white/20" : "border-linia-2"} ${className}`}>
      <blockquote className={`font-display text-[22px] leading-snug font-semibold tracking-[-0.01em] ${ciemne ? "text-white" : "text-czern"}`}>
        {bezSierot(`„${o.tresc}”`)}
      </blockquote>
      <figcaption className={`mt-2 text-base ${ciemne ? "text-na-zielonym" : "text-tekst-2"}`}>
        {bezSierot(`${o.autor}, ${o.miasto}. ${o.usluga}, opinia z Fixly`)}
      </figcaption>
    </figure>
  );
}

export type TrescUslugi = {
  naglowek: string;
  czesci: [naglowek: string, tekst: string][];
  tlo?: Tlo;
  uklad?: "kolumny" | "wiersze" | "obok";
} & Odstepy;

// Dłuższy opis usługi: dwie kolumny, wiersze z nazwą po lewej albo ciągły tekst obok nagłówka.
export function WiecejOUsludze({ naglowek, czesci, tlo = "jasne", uklad = "kolumny", className = "", ...o }: TrescUslugi & { className?: string }) {
  const obok = uklad === "obok";
  const wiersze = uklad === "wiersze";
  return (
    <Rama id="wiecej-h2" tlo={tlo} className={`${LINKI} ${className}`} {...o}>
      <div className={obok ? "grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20" : ""}>
        <div>
          <h2 id="wiecej-h2" className={`naglowek-sekcji ${obok ? "lg:sticky lg:top-28" : "max-w-[17em]"}`}>
            <DwieCzesci tekst={naglowek} />
          </h2>
        </div>
        <JednoOtwarte
          start="0"
          className={`zwijane ${
            obok
              ? "space-y-8 lg:space-y-10"
              : wiersze
                ? "mt-8 border-b border-linia-2 lg:mt-14"
                : "mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2 lg:mt-14 lg:gap-x-20 lg:gap-y-12"
          }`}
        >
          {czesci.map(([h3, tekst], i) => (
            <div
              key={h3}
              className={wiersze ? "grid gap-2 border-t border-linia-2 py-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-8" : ""}
            >
              <Zwijany nr={i} tytul={bezSierot(h3)} className="text-[22px] leading-tight lg:text-[28px]">
                <p className={`text-tekst-2 sm:text-lg ${wiersze ? "" : "mt-2 lg:mt-3"}`}>{zeZnacznikami(tekst)}</p>
              </Zwijany>
            </div>
          ))}
        </JednoOtwarte>
      </div>
    </Rama>
  );
}

// Krótka opinia na pierwszym ekranie.
export function OpiniaHero({ o, ciemne = false, className = "" }: { o: Opinia; ciemne?: boolean; className?: string }) {
  return (
    <figure className={`hero-opinia ${className}`}>
      <blockquote className="font-display text-[18px] leading-snug font-semibold tracking-[-0.01em] sm:text-[22px]">
        {bezSierot(`„${o.tresc}”`)}
      </blockquote>
      <figcaption className={`mt-1 max-sm:text-sm ${ciemne ? "text-na-zielonym" : "text-tekst-2"}`}>
        {bezSierot(`${o.autor}, ${o.miasto}. ${o.usluga}, opinia z Fixly`)}
      </figcaption>
    </figure>
  );
}

const MIASTA = [
  ["Gliwice", "gliwice"],
  ["Katowice", "katowice"],
  ["Wrocław", "wroclaw"],
  ["Zakopane", "zakopane"],
];

export type TrescMiast = {
  naglowek: string;
  // Teksty o każdym mieście (kolejność MIASTA) albo jeden wspólny akapit z linkami.
  teksty?: [string, string, string, string];
  akapit?: string;
  dalej: string;
  tlo?: Tlo;
} & Odstepy;

// Cztery kluczowe miasta z okolicami w jednym rzędzie. Teksty w kolejności MIASTA.
// Na telefonie nazwy miast w nagłówku są mniejsze i stoją pod nazwą usługi.
export function MiastaGrupy({ naglowek, teksty, akapit, dalej, tlo = "jasne", className = "", ...o }: TrescMiast & { className?: string }) {
  return (
    <Rama id="miasta-h2" tlo={tlo} className={`${LINKI} ${className}`} {...o}>
      <h2 id="miasta-h2" className="naglowek-sekcji max-w-[17em]">
        <DwieCzesci tekst={naglowek.replace(" w Gliwicach", "|w Gliwicach")} />
      </h2>
      {akapit && <p className="mt-5 max-w-[720px] text-lg text-tekst-2 lg:mt-8">{zeZnacznikami(akapit)}</p>}
      {teksty && (
        <ul className="mt-6 grid grid-cols-2 gap-x-4 sm:gap-x-10 lg:mt-10 lg:grid-cols-4 lg:gap-x-8">
          {MIASTA.map(([nazwa, slug], i) => (
            <li key={slug} className="border-t border-linia-2 pt-2 pb-4 sm:pt-3 sm:pb-5">
              <h3 className="text-[22px] leading-tight">
                <Link href={`/${slug}`} className="group inline-flex min-h-11 items-center text-zielony-ciemny">
                  <span className="podkreslenie">{nazwa}</span>
                </Link>
              </h3>
              <p className="text-tekst-2 max-sm:text-sm">{bezSierot(teksty[i])}</p>
            </li>
          ))}
        </ul>
      )}
      <p className={akapit ? "mt-4 max-w-[720px] text-lg text-tekst-2" : "mt-2 text-tekst-2 lg:mt-4"}>{zeZnacznikami(dalej)}</p>
    </Rama>
  );
}

export type TrescOkolic = { naglowek: string; miejsca: [nazwy: string, tekst: string][] } & Odstepy;

// Miejscowości wokół jednego miasta, po dwie w kolumnie.
export function OkoliceMiasta({ naglowek, miejsca, ...o }: TrescOkolic) {
  return (
    <Rama id="okolice-h2" tlo="jasne" className={LINKI} {...o}>
      <h2 id="okolice-h2" className="naglowek-sekcji max-w-[17em]">
        <DwieCzesci tekst={naglowek} />
      </h2>
      <JednoOtwarte start="0" tag="ul" className="zwijane mt-6 grid gap-x-10 gap-y-8 sm:mt-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-x-8">
        {miejsca.map(([nazwy, tekst], i) => (
          <li key={nazwy} className="border-t-2 border-zielony-ciemny pt-5">
            <Zwijany nr={i} tytul={bezSierot(nazwy)} className="text-[22px] leading-tight text-zielony-ciemny lg:min-h-[2.5em]">
              <p className="mt-2 text-tekst-2 sm:text-lg">{zeZnacznikami(tekst)}</p>
            </Zwijany>
          </li>
        ))}
      </JednoOtwarte>
    </Rama>
  );
}
