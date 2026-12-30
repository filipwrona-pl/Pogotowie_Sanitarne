import Link from "next/link";
import type { ReactNode } from "react";
import { firma } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";

const LINK = "underline decoration-1 underline-offset-4 hover:decoration-2 max-sm:inline-block max-sm:py-2";

const USLUGI = [
  ["sprzatanie-po-zgonie", "Sprzątanie po zgonie"],
  ["sprzatanie-po-zalaniu", "po zalaniu"],
  ["sprzatanie-po-pozarze", "po pożarze"],
  ["sprzatanie-z-ubezpieczenia", "z ubezpieczenia"],
  ["uslugi-ddd", "usługi DDD"],
];

const MIASTA = [
  ["gliwice", "Gliwice"],
  ["katowice", "Katowice"],
  ["wroclaw", "Wrocław"],
  ["zakopane", "Zakopane"],
];

function Linki({ lista }: { lista: string[][] }) {
  return lista.map(([adres, nazwa], i) => (
    <span key={adres}>
      {i > 0 && ", "}
      <Link href={`/${adres}`} className={LINK}>
        {nazwa}
      </Link>
    </span>
  ));
}

const siedziba = firma.biura[0];

const FAKTY: { nazwa: string; tresc: ReactNode }[] = [
  { nazwa: "Siedziba", tresc: `${siedziba.ulica}, ${siedziba.miasto}` },
  {
    nazwa: "Telefon",
    tresc: (
      <>
        <a href={firma.telefonHref} className={`liczby whitespace-nowrap ${LINK}`}>
          {firma.telefon}
        </a>
        , codziennie 8–20
      </>
    ),
  },
  {
    nazwa: "E-mail",
    tresc: (
      <a href={`mailto:${firma.email}`} className={`break-words ${LINK}`}>
        {firma.email}
      </a>
    ),
  },
  { nazwa: "Co robimy", tresc: <Linki lista={USLUGI} /> },
  {
    nazwa: "Gdzie pracujemy",
    tresc: (
      <>
        <Linki lista={MIASTA} /> i&nbsp;okolice, a&nbsp;na zlecenia{" "}
        <Link href="/cala-polska" className={LINK}>
          cała Polska
        </Link>
      </>
    ),
  },
  { nazwa: "Dla kogo", tresc: bezSierot("Rodziny, właściciele mieszkań, wspólnoty i instytucje") },
];

const dzien = new Intl.DateTimeFormat("pl-PL", { dateStyle: "long", timeZone: "UTC" }).format(new Date(firma.faktyZDnia));

export function FaktyOFirmie() {
  return (
    <section aria-labelledby="fakty-h2" className="px-3 pt-12 sm:px-4 sm:pt-20 lg:pt-28">
      <div className="rounded-2xl wyspa-zielen py-11 sm:py-20 lg:py-24">
        <div className="wrap">
          <h2 id="fakty-h2" className="naglowek-sekcji">
            Fakty o&nbsp;firmie
          </h2>
          <p className="mt-4 max-w-[820px] text-[22px] leading-snug text-pretty lg:mt-6 lg:text-[28px]">
            {bezSierot(
              "Pogotowie Sanitarne to firma z Gliwic, która sprząta po zgonach, zalaniach i pożarach.",
            )}
          </p>
          <dl className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-x-12">
            {FAKTY.map((f) => (
              <div key={f.nazwa} className="border-t border-linia-2 py-4 sm:py-6 lg:py-8">
                <dt className="font-semibold text-zielony-ciemny">{f.nazwa}</dt>
                <dd className="mt-1 text-lg leading-snug sm:mt-2">{f.tresc}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-tekst-2">
            Stan na <time dateTime={firma.faktyZDnia}>{dzien}</time>
          </p>
        </div>
      </div>
    </section>
  );
}
