import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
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

const LINK = "font-semibold underline decoration-1 underline-offset-4 hover:decoration-2";
const LINKI = "[&_p_a]:font-semibold [&_p_a]:underline [&_p_a]:decoration-1 [&_p_a]:underline-offset-4 [&_p_a:hover]:decoration-2";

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
    <section aria-labelledby="uslugi-h2" className={`wrap py-14 sm:py-20 lg:py-28 ${LINKI}`}>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <h2 id="uslugi-h2" className="naglowek-sekcji">
          {bezSierot(naglowek)}
        </h2>
        <p className="text-lg text-tekst-2">{zeZnacznikami(wstep)}</p>
      </div>
      <ul className={wiersze ? "mt-8 border-b border-linia-2 lg:mt-14" : "mt-8 grid gap-x-16 md:grid-cols-2 lg:mt-14"}>
        {opisy.map(([slug, tekst]) => (
          <li
            key={slug}
            className={`border-t border-linia-2 py-6 lg:py-8 ${wiersze ? "grid gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16" : ""}`}
          >
            <h3 className="text-[22px] leading-tight lg:text-[28px]">
              <Link href={`/${slug}`} className="group inline-flex min-h-11 items-center gap-2 text-zielony-ciemny">
                <span className="podkreslenie">{bezSierot(nazwaUslugi(slug))}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 lg:size-6"
                />
              </Link>
            </h3>
            <p className={`text-lg text-tekst-2 ${wiersze ? "" : "mt-2 lg:mt-3"}`}>{zeZnacznikami(tekst)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Gwiazdki({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex gap-1 ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-5 fill-current" />
      ))}
    </span>
  );
}

const podpis = (o: Opinia) => `, ${o.miasto}. ${o.usluga}, ${o.data}`;

type Tlo = "jasne" | "mieta" | "zielen" | "czern";

const TLO: Record<Tlo, { wyspa: string; drobne: string; mocne: string; linia: string; karta: string }> = {
  jasne: { wyspa: "", drobne: "text-tekst-2", mocne: "text-czern", linia: "border-linia-2", karta: "bg-zielony-ciemny text-white" },
  mieta: {
    wyspa: "rounded-2xl bg-mieta-tlo py-14 sm:py-20 lg:py-24",
    drobne: "text-tekst-2",
    mocne: "text-czern",
    linia: "border-linia-2",
    karta: "bg-zielony-ciemny text-white",
  },
  zielen: {
    wyspa: "rounded-2xl bg-zielony-ciemny py-14 text-white [--obwodka:#fff] sm:py-20 lg:py-24",
    drobne: "text-mieta-tekst",
    mocne: "text-white",
    linia: "border-white/20",
    karta: "bg-tlo text-czern",
  },
  czern: {
    wyspa: "rounded-2xl bg-czern py-14 text-tlo [--obwodka:#fff] sm:py-20 lg:py-24",
    drobne: "text-na-czarnym",
    mocne: "text-tlo",
    linia: "border-linia-czarna",
    karta: "bg-zielony-ciemny text-white",
  },
};

// Na jasnym tle odstępy sąsiednich sekcji by się dodawały, więc jedną krawędź można pominąć.
type Odstepy = { bezGory?: boolean; bezDolu?: boolean };
const odstepy = ({ bezGory, bezDolu }: Odstepy) =>
  `${bezGory ? "" : "pt-14 sm:pt-20 lg:pt-28"} ${bezDolu ? "" : "pb-14 sm:pb-20 lg:pb-28"}`;

// Sekcja na wyspie albo wprost na tle strony.
function Rama({ id, tlo, children, className = "", ...o }: { id: string; tlo: Tlo; children: ReactNode; className?: string } & Odstepy) {
  return tlo === "jasne" ? (
    <section aria-labelledby={id} className={`wrap ${odstepy(o)} ${className}`}>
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
  uklad?: "karta" | "szeroki";
} & Odstepy;

// Ocena z Fixly dużą cyfrą, najmocniejsza opinia i niżej pozostałe.
// Układ „karta” stawia ocenę obok cytatu, „szeroki” nad nim, w jednej linii z nagłówkiem.
export function OpinieGrupy({ naglowek, duza, male, tlo = "czern", uklad = "karta", className, children, ...o }: TrescOpinii & { className?: string; children?: ReactNode }) {
  const k = TLO[tlo];
  const szeroki = uklad === "szeroki";
  const h2 = (
    <h2 id="opinie-h2" className="naglowek-sekcji">
      {bezSierot(naglowek)}
    </h2>
  );
  const ocena = (
    <a
      href={firma.fixlyUrl}
      target="_blank"
      rel="noopener"
      className={`group flex items-center gap-6 self-start rounded-xl ${k.karta} ${
        szeroki ? "p-5 pr-8 lg:p-6 lg:pr-10" : "p-6 lg:flex-col lg:items-start lg:gap-5 lg:p-8"
      }`}
    >
      <span
        className={`liczby font-display text-[64px] leading-none font-extrabold tracking-[-0.03em] ${szeroki ? "" : "lg:text-[112px]"}`}
      >
        {firma.fixlyOcena}
      </span>
      <span>
        <Gwiazdki />
        <span className="mt-2 block text-lg">
          <span className="podkreslenie font-semibold">{firma.fixlyOpinie} opinii na Fixly</span>
        </span>
      </span>
    </a>
  );
  const cytat = (
    <figure className={`flex flex-col justify-between gap-6 ${szeroki ? `mt-8 border-t pt-8 lg:mt-14 lg:pt-12 ${k.linia}` : ""}`}>
      <blockquote className="font-display text-[28px] leading-[1.2] font-extrabold tracking-[-0.02em] text-pretty sm:text-[36px] xl:text-[44px] xl:leading-[1.15]">
        {bezSierot(`„${duza.tresc}”`)}
      </blockquote>
      <figcaption className={`text-lg ${k.drobne}`}>
        <span className={`font-semibold ${k.mocne}`}>{duza.autor}</span>
        {podpis(duza)}
      </figcaption>
    </figure>
  );
  return (
    <Rama id="opinie-h2" tlo={tlo} className={className} {...o}>
      {szeroki ? (
        <>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
            {h2}
            <div className="shrink-0">{ocena}</div>
          </div>
          {cytat}
        </>
      ) : (
        <>
          {h2}
          <div className="mt-8 grid gap-8 lg:mt-14 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-20">
            {ocena}
            {cytat}
          </div>
        </>
      )}
      <ul className={`mt-10 grid gap-x-10 lg:mt-16 ${male.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {male.map((m) => (
          <li key={m.autor + m.miasto} className={`border-t py-6 md:pb-0 ${k.linia}`}>
            <figure>
              <blockquote className="text-lg">{bezSierot(`„${m.tresc}”`)}</blockquote>
              <figcaption className={`mt-3 ${k.drobne}`}>
                <span className={`font-semibold ${k.mocne}`}>{m.autor}</span>
                {podpis(m)}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {children}
      <p className={`mt-4 md:mt-10 ${k.drobne}`}>
        Opinie przepisaliśmy bez zmian{" "}
        <a href={firma.fixlyUrl} target="_blank" rel="noopener" className={`inline-block py-3 ${k.mocne} ${LINK}`}>
          z&nbsp;naszego profilu na Fixly
        </a>
        .
      </p>
    </Rama>
  );
}

export type TrescUslugi = {
  naglowek: string;
  czesci: [naglowek: string, tekst: string][];
  tlo?: "jasne" | "mieta";
  uklad?: "kolumny" | "wiersze" | "obok";
} & Odstepy;

// Dłuższy opis usługi: dwie kolumny, wiersze z nazwą po lewej albo ciągły tekst obok nagłówka.
export function WiecejOUsludze({ naglowek, czesci, tlo = "jasne", uklad = "kolumny", ...o }: TrescUslugi) {
  const obok = uklad === "obok";
  const wiersze = uklad === "wiersze";
  return (
    <Rama id="wiecej-h2" tlo={tlo} className={LINKI} {...o}>
      <div className={obok ? "grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20" : ""}>
        <div>
          <h2 id="wiecej-h2" className={`naglowek-sekcji ${obok ? "lg:sticky lg:top-28" : "max-w-[17em]"}`}>
            {bezSierot(naglowek)}
          </h2>
        </div>
        <div
          className={
            obok
              ? "space-y-8 lg:space-y-10"
              : wiersze
                ? "mt-8 border-b border-linia-2 lg:mt-14"
                : "mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2 lg:mt-14 lg:gap-x-20 lg:gap-y-12"
          }
        >
          {czesci.map(([h3, tekst]) => (
            <div
              key={h3}
              className={wiersze ? "grid gap-2 border-t border-linia-2 py-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-8" : ""}
            >
              <h3 className="text-[22px] leading-tight lg:text-[28px]">{bezSierot(h3)}</h3>
              <p className={`text-lg text-tekst-2 ${wiersze ? "" : "mt-2 lg:mt-3"}`}>{zeZnacznikami(tekst)}</p>
            </div>
          ))}
        </div>
      </div>
    </Rama>
  );
}

// Krótka opinia na pierwszym ekranie.
export function OpiniaHero({ o, ciemne = false, className = "" }: { o: Opinia; ciemne?: boolean; className?: string }) {
  return (
    <figure className={className}>
      <blockquote className="font-display text-[22px] leading-snug font-semibold tracking-[-0.01em]">
        {bezSierot(`„${o.tresc}”`)}
      </blockquote>
      <figcaption className={`mt-1 ${ciemne ? "text-mieta-tekst" : "text-tekst-2"}`}>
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
  teksty: [string, string, string, string];
  dalej: string;
  tlo?: "jasne" | "mieta";
  uklad?: "kolumny" | "wiersze";
} & Odstepy;

// Cztery kluczowe miasta z okolicami. Teksty w kolejności MIASTA.
export function MiastaGrupy({ naglowek, teksty, dalej, tlo = "jasne", uklad = "kolumny", ...o }: TrescMiast) {
  const wiersze = uklad === "wiersze";
  return (
    <Rama id="miasta-h2" tlo={tlo} className={LINKI} {...o}>
      <h2 id="miasta-h2" className="naglowek-sekcji max-w-[16em]">
        {bezSierot(naglowek)}
      </h2>
      <ul className={wiersze ? "mt-8 lg:mt-14" : "mt-8 grid gap-x-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-x-8"}>
        {MIASTA.map(([nazwa, slug], i) => (
          <li
            key={slug}
            className={
              wiersze
                ? "grid border-t border-linia-2 py-4 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:items-center sm:gap-10 lg:gap-16 lg:py-5"
                : "border-t-2 border-zielony-ciemny pt-3 pb-8"
            }
          >
            <h3 className={wiersze ? "text-[28px] leading-tight lg:text-[44px]" : "text-[28px] leading-tight"}>
              <Link href={`/${slug}`} className="group inline-flex min-h-11 items-center text-zielony-ciemny">
                <span className="podkreslenie">{nazwa}</span>
              </Link>
            </h3>
            <p className={`text-lg text-tekst-2 ${wiersze ? "" : "mt-2"}`}>{bezSierot(teksty[i])}</p>
          </li>
        ))}
      </ul>
      <p className={`text-lg text-tekst-2 ${wiersze ? "border-t border-linia-2 pt-6" : ""}`}>{zeZnacznikami(dalej)}</p>
    </Rama>
  );
}

export type TrescOkolic = { naglowek: string; miejsca: [nazwy: string, tekst: string][] } & Odstepy;

// Miejscowości wokół jednego miasta, po dwie w kolumnie.
export function OkoliceMiasta({ naglowek, miejsca, ...o }: TrescOkolic) {
  return (
    <Rama id="okolice-h2" tlo="jasne" {...o}>
      <h2 id="okolice-h2" className="naglowek-sekcji max-w-[17em]">
        {bezSierot(naglowek)}
      </h2>
      <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-x-8">
        {miejsca.map(([nazwy, tekst]) => (
          <li key={nazwy} className="border-t-2 border-zielony-ciemny pt-5">
            <h3 className="text-[22px] leading-tight text-zielony-ciemny lg:min-h-[2.5em]">{bezSierot(nazwy)}</h3>
            <p className="mt-2 text-lg text-tekst-2">{bezSierot(tekst)}</p>
          </li>
        ))}
      </ul>
    </Rama>
  );
}
