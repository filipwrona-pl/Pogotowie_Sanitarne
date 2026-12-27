import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { bezSierot } from "@/lib/tekst";
import { naStart } from "@/lib/wybor";
import { SuwakRoku } from "./SuwakRoku";
import { MIESIACE, PRACE, type Termin } from "./terminy";
import s from "./style.module.css";

const START = "12";
const wybor = naStart(START);
const NUMERY = MIESIACE.map((_, i) => i + 1);

// Każda praca ma kilka różnych terminów, każdy z listą miesięcy, w których obowiązuje.
const TERMINY = PRACE.map(({ slug, termin }) => {
  const wersje = new Map<string, Termin & { miesiace: string }>();
  for (const m of NUMERY) {
    const t = termin(m);
    const klucz = JSON.stringify(t);
    wersje.set(klucz, { ...t, miesiace: `${wersje.get(klucz)?.miesiace ?? ""} ${m}`.trim() });
  }
  return {
    slug,
    wersje: [...wersje.values()],
    teraz: NUMERY.filter((m) => termin(m).teraz).join(" "),
  };
});

const PODPISY = [
  ["odsniezanie-dachow", "Śnieg i sople", s.pSnieg],
  ["czyszczenie-rynien", "Rynny", s.pRynny],
  ["zabezpieczenie-przed-ptactwem", "Gołębie", s.pGniazda],
  ["mycie-okien-nieotwieranych", "Okna klatki", s.pOkna],
  ["usuwanie-graffiti", "Graffiti", s.pNapis],
] as const;

// Suwak miesięcy steruje rysunkiem i terminami.
export function Rok({ nazwy, naglowek, children }: { nazwy: Record<string, string>; naglowek: ReactNode; children: ReactNode }) {
  return (
    <SuwakRoku start={START} className={`wrap hero-kolej ${s.rok}`}>
      <div className={`hero-rozpusc ${s.rokNaglowek}`}>{naglowek}</div>

      <div data-rysunek className={s.rysunek}>
        <p aria-hidden="true" data-miesiac className={s.miesiac}>
          {MIESIACE.map((nazwa, i) => (
            <span key={nazwa} {...wybor.dla(`${i + 1}`)} className="tylko-wybrane">
              {nazwa}
            </span>
          ))}
        </p>
        <div className={s.scena}>
          {children}
          {PODPISY.map(([slug, napis, klasa]) => (
            <span
              key={slug}
              aria-hidden="true"
              className={`${s.podpis} ${klasa}`}
              {...wybor.dla(TERMINY.find((t) => t.slug === slug)?.teraz ?? "")}
            >
              {napis}
            </span>
          ))}
        </div>
        <div className={s.suwak}>
          <div aria-hidden="true" className={s.skala}>
            {MIESIACE.map((nazwa, i) => (
              <span key={nazwa} {...wybor.dla(`${i + 1}`)}>
                <span className="max-md:hidden">{nazwa.slice(0, 3).toLowerCase()}</span>
                <span className="md:hidden">{nazwa[0]}</span>
              </span>
            ))}
          </div>
          <input
            type="range"
            min={1}
            max={12}
            step={1}
            defaultValue={START}
            autoComplete="off"
            aria-label="Miesiąc"
            aria-valuetext={MIESIACE[11]}
          />
        </div>
      </div>

      <div className={s.kiedyZlecic}>
        <h2 className="naglowek-sekcji">Co zlecić w&nbsp;budynku i&nbsp;kiedy</h2>
        <p className="mt-3 mb-6 text-lg text-na-zielonym lg:mb-10">{bezSierot("Przesuń suwak pod rysunkiem na swój miesiąc.")}</p>
        <ul className={s.terminy}>
        {TERMINY.map((t) => (
          <li key={t.slug} {...wybor.dla(t.teraz)}>
            <h3>
              <Link href={`/${t.slug}`} className="group">
                <span className="podkreslenie">{nazwy[t.slug]}</span>
              </Link>
            </h3>
            {t.wersje.map((w) => (
              <Fragment key={w.miesiace}>
                <p {...wybor.dla(w.miesiace)} className={`${s.kiedy} tylko-wybrane`}>
                  {bezSierot(w.kiedy)}
                </p>
                <p {...wybor.dla(w.miesiace)} className={`${s.opis} tylko-wybrane`}>
                  {bezSierot(w.opis)}
                </p>
              </Fragment>
            ))}
          </li>
        ))}
        </ul>
      </div>
    </SuwakRoku>
  );
}
