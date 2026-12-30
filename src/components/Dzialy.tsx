import { ChevronDown } from "lucide-react";
import Image from "@/components/Zdjecie";
import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { firma } from "@/lib/dane";
import { dzialy, oddzialy } from "@/lib/dzialy";
import { bezSierot } from "@/lib/tekst";
import { naStart } from "@/lib/wybor";
import ekipa from "@/zdjecia/ekipa-przy-aucie.jpg";
import { Kopiuj } from "./Kopiuj";
import s from "./Dzialy.module.css";

// „gotowy” to stan przycisków kopiowania w środku, ma przetrwać zmianę działu.
const START = "dzial:0 gotowy";
const wybor = naStart(START);

function Dane({ telefon, email, jasne = false }: { telefon?: string; email: string; jasne?: boolean }) {
  const styl = jasne ? "plyn-na-jasnym" : "";
  return (
    <ul>
      {telefon ? (
        <li className="flex items-center gap-2">
          <a
            href={`tel:+48${telefon.replace(/\s/g, "")}`}
            className="liczby group inline-flex min-h-12 items-center font-display text-[28px] leading-tight font-extrabold tracking-tight whitespace-nowrap"
          >
            <span className="podkreslenie">{telefon}</span>
          </a>
          <span className="max-lg:hidden">
            <Kopiuj wartosc={telefon} podpowiedz="Kopiuj numer" className={styl} />
          </span>
        </li>
      ) : null}
      <li className="flex items-center gap-1.5">
        <a href={`mailto:${email}`} className="group inline-flex min-h-11 items-center text-base font-semibold sm:text-lg">
          <span className="podkreslenie [overflow-wrap:anywhere]">{email}</span>
        </a>
        <span className="max-lg:hidden">
          <Kopiuj wartosc={email} podpowiedz="Kopiuj e-mail" className={`${styl} plyn-w-dol`} />
        </span>
      </li>
    </ul>
  );
}

// Do 1023 px rozwijane wiersze, od 1024 px lista po lewej i karta wybranego działu po prawej.
export function Dzialy() {
  return (
    <section aria-labelledby="dzialy-h2" className="overflow-x-clip py-16 sm:py-20 lg:py-28">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-16">
          <div className="lg:self-center">
            <h2 id="dzialy-h2" className="naglowek-sekcji">
              Kontakt do&nbsp;działów
            </h2>
            <p className="mt-5 max-w-[520px] text-lg text-tekst-2">
              Masz pytania dotyczące naszej oferty, realizacji usług lub współpracy? Wybierz właściwy dział
              z&nbsp;poniższej listy, aby Twoja sprawa trafiła bezpośrednio do odpowiednich specjalistów.
            </p>
            <p className="mt-3 text-lg text-tekst-2">
              Telefon alarmowy:{" "}
              <a href={firma.telefonHref} className="liczby py-[11px] font-semibold whitespace-nowrap text-czern underline underline-offset-4">
                {firma.telefon}
              </a>
            </p>
          </div>
          <div className="zdjecie-zoom overflow-hidden rounded-xl">
            <Image
              src={ekipa}
              alt="Trzech pracowników Pogotowia Sanitarnego wyładowuje sprzęt z oklejonego auta firmy"
              sizes="(min-width: 1280px) 590px, (min-width: 1024px) 46vw, 100vw"
              placeholder="blur"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>

        <JednoOtwarte start={START} tag="ul" className={s.dzialy}>
          {dzialy.map((d, i) => (
            <li key={d.nazwa} className={s.dzial}>
              <h3 id={`dzial-${i}`} className={s.nazwa}>
                {bezSierot(d.nazwa)}
                <button
                  type="button"
                  {...wybor.opcja(`dzial:${i}`, "aria-expanded")}
                  data-odznacz=""
                  aria-labelledby={`dzial-${i}`}
                  aria-controls={`dzial-${i}-tresc`}
                  className={s.przycisk}
                >
                  <ChevronDown aria-hidden="true" className="size-5" strokeWidth={2.2} />
                </button>
              </h3>
              <div id={`dzial-${i}-tresc`} {...wybor.dla(`dzial:${i}`)} className={s.tresc}>
                <div className={s.karta}>
                  <p aria-hidden="true" className={s.tytul}>
                    {bezSierot(d.nazwa)}
                  </p>
                  <p className={s.wstep}>Skontaktuj się z&nbsp;nami w&nbsp;sprawach:</p>
                  <ul className={s.sprawy}>
                    {d.sprawy.map((x) => (
                      <li key={x}>{bezSierot(x)}</li>
                    ))}
                  </ul>
                  <div className={s.dane}>
                    <Dane telefon={d.telefon} email={d.email} />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </JednoOtwarte>

        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:gap-x-16">
          {oddzialy.map((m) => (
            <li key={m.nazwa}>
              <h3 className="text-[22px] leading-tight">{m.nazwa}</h3>
              <p className="mt-2 mb-1 text-tekst-2">{m.adres}</p>
              <Dane telefon={m.telefon} email={m.email} jasne />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
