"use client";

import { useRef, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma, miasta, sytuacje } from "@/lib/dane";

type Stan = "gotowy" | "wysylanie" | "blad";
type Dane = {
  sytuacja: string;
  miejscowosc: string;
  opis: string;
  imie: string;
  nazwisko: string;
  telefon: string;
  email: string;
};
type Pole = keyof Dane;
type Bledy = Partial<Record<Pole, string>>;

const INNE = "Coś innego";
const PUSTE: Dane = { sytuacja: "", miejscowosc: "", opis: "", imie: "", nazwisko: "", telefon: "", email: "" };
const GLOWNE_MIASTA = miasta.map((m) => m.nazwa).filter((n) => n !== "Cała Polska");

// Ekrany leżą jeden na drugim w tej samej komórce siatki, więc karta ma stałą wysokość.
// OPIS pojawia się tylko po wybraniu „Coś innego” i należy jeszcze do kroku 1.
const WYBOR = 1;
const OPIS = 2;
const MIEJSCE = 3;
const OSOBA = 4;
const KONIEC = 5;
const numerKroku = (ekran: number) => (ekran <= OPIS ? 1 : ekran === MIEJSCE ? 2 : 3);

function bladPola(pole: Pole, d: Dane): string {
  const w = d[pole].trim();
  switch (pole) {
    case "miejscowosc":
      return w.length < 2 ? "Wpisz miejscowość." : "";
    case "opis":
      return d.sytuacja === INNE && w.length < 3 ? "Napisz krótko, co się stało." : "";
    case "imie":
      return w.length < 2 ? "Wpisz imię." : "";
    case "nazwisko":
      return w.length < 2 ? "Wpisz nazwisko." : "";
    case "telefon":
      return w.replace(/\D/g, "").length < 9 ? "Wpisz cały numer telefonu, 9 cyfr." : "";
    case "email":
      return w && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(w) ? "Sprawdź adres, na przykład jan@poczta.pl." : "";
    default:
      return "";
  }
}

function kiedyOddzwonimy() {
  const godzina = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Warsaw", hour: "2-digit", hourCycle: "h23" }).format(new Date()),
  );
  if (godzina < 8) return "Oddzwonimy dziś po 8:00.";
  if (godzina >= 20) return "Oddzwonimy jutro po 8:00.";
  return "Oddzwonimy na podany numer.";
}

function Ekran({ nr, krok, children }: { nr: number; krok: number; children: ReactNode }) {
  const aktywny = nr === krok;
  return (
    <div
      data-ekran={nr}
      inert={!aktywny}
      className={`ekran ${aktywny ? "" : nr < krok ? "ekran-przed" : "ekran-po"}`}
    >
      {children}
    </div>
  );
}

// Błąd rozwija się i zwija miękko; przy zwijaniu pamięta ostatnią treść, żeby nic nie przeskoczyło.
function Blad({ id, tresc }: { id: string; tresc?: string }) {
  const [ostatnia, setOstatnia] = useState("");
  if (tresc && tresc !== ostatnia) setOstatnia(tresc);
  return (
    <div
      className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-[var(--ease-miekki)] motion-reduce:transition-none ${
        tresc ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <p id={id} aria-live="polite" aria-hidden={!tresc} className="overflow-hidden text-sm font-medium text-blad">
        <span className="block pt-2">{tresc || ostatnia}</span>
      </p>
    </div>
  );
}

function PrzyciskWyslij({
  wariant,
  zajety = false,
  children,
}: {
  wariant: "obrys" | "zielony";
  zajety?: boolean;
  children: ReactNode;
}) {
  const Ikona = zajety ? Loader2 : ArrowRight;
  const ikona = <Ikona className={zajety ? "animate-spin" : ""} />;
  return (
    <button
      type="submit"
      aria-disabled={zajety}
      className={`odslon odslon-${wariant} odslon-lewo w-full sm:w-auto ${zajety ? "pointer-events-none" : ""}`}
    >
      <span className="odslon-ikona-start" aria-hidden="true">
        {ikona}
      </span>
      <span className="odslon-tekst" aria-live="polite">
        {children}
      </span>
      <span className="odslon-ikona" aria-hidden="true">
        {ikona}
      </span>
    </button>
  );
}

function PoleTekstowe({
  nazwa,
  etykieta,
  nieobowiazkowe = false,
  blad,
  ...reszta
}: {
  nazwa: Pole;
  etykieta: string;
  nieobowiazkowe?: boolean;
  blad?: string;
} & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={nazwa} className="block text-[15px] font-semibold">
        {etykieta}
        {nieobowiazkowe ? <span className="font-normal text-tekst-2"> (nieobowiązkowo)</span> : null}
      </label>
      <input
        id={nazwa}
        name={nazwa}
        required={!nieobowiazkowe}
        aria-invalid={blad ? true : undefined}
        aria-describedby={blad ? `blad-${nazwa}` : undefined}
        className="pole mt-2"
        {...reszta}
      />
      <Blad id={`blad-${nazwa}`} tresc={blad} />
    </div>
  );
}

const tytulKroku = "font-display text-[26px] leading-tight font-extrabold tracking-tight outline-none sm:text-[28px]";
const wybor =
  "flex items-center justify-between gap-3 rounded-lg border text-left font-semibold transition-[background-color,border-color,transform] duration-500 ease-[var(--ease-miekki)] active:scale-[0.98]";
const wyborStan = (wybrany: boolean) =>
  wybrany
    ? "border-zielony bg-mieta text-zielony-ciemny"
    : "border-linia-2 bg-tlo hover:border-zielony hover:bg-mieta-tlo";

// Formularz w trzech krokach: co się stało, gdzie, do kogo oddzwonić.
export function Formularz() {
  const [krok, setKrok] = useState(WYBOR);
  const [dane, setDane] = useState<Dane>(PUSTE);
  const [bledy, setBledy] = useState<Bledy>({});
  const [stan, setStan] = useState<Stan>("gotowy");
  const [oddzwonimy, setOddzwonimy] = useState("");
  const pulapka = useRef<HTMLInputElement>(null);
  const formularz = useRef<HTMLFormElement>(null);

  const inne = dane.sytuacja === INNE;

  function ustaw(pole: Pole, wartosc: string) {
    const nowe = { ...dane, [pole]: wartosc };
    setDane(nowe);
    if (bledy[pole] && !bladPola(pole, nowe)) setBledy({ ...bledy, [pole]: "" });
  }

  function sprawdzPoWyjsciu(pole: Pole) {
    if (dane[pole].trim()) setBledy((b) => ({ ...b, [pole]: bladPola(pole, dane) }));
  }

  function idz(nr: number) {
    setKrok(nr);
    // Po zmianie ekranu czytnik i klawiatura zaczynają od jego nagłówka.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const f = formularz.current;
        const cel = nr === OPIS ? "textarea" : "h3";
        f?.querySelector<HTMLElement>(`[data-ekran="${nr}"] ${cel}`)?.focus({ preventScroll: true });
        if (f && f.getBoundingClientRect().top < 96) f.scrollIntoView({ block: "start" });
      }),
    );
  }

  function wybierz(tytul: string) {
    setDane({ ...dane, sytuacja: tytul });
    setBledy({ ...bledy, opis: "" });
    idz(tytul === INNE ? OPIS : MIEJSCE);
  }

  function cofnij() {
    idz(krok === OSOBA ? MIEJSCE : krok === MIEJSCE && inne ? OPIS : WYBOR);
  }

  function sprawdz(pola: Pole[]) {
    const nowe: Bledy = {};
    for (const p of pola) nowe[p] = bladPola(p, dane);
    setBledy({ ...bledy, ...nowe });
    const pierwszy = pola.find((p) => nowe[p]);
    if (pierwszy) document.getElementById(pierwszy)?.focus();
    return !pierwszy;
  }

  async function wyslij(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (stan === "wysylanie" || krok === WYBOR || krok === KONIEC) return;
    if (krok === OPIS) {
      if (sprawdz(["opis"])) idz(MIEJSCE);
      return;
    }
    if (krok === MIEJSCE) {
      if (sprawdz(["miejscowosc"])) idz(OSOBA);
      return;
    }
    if (!sprawdz(["imie", "nazwisko", "telefon", "email"])) return;

    setStan("wysylanie");
    try {
      const tresc = new FormData();
      for (const [k, w] of Object.entries(dane)) tresc.set(k, w.trim());
      tresc.set("firma_www", pulapka.current?.value ?? "");
      const odp = await fetch("/api/wycena", { method: "POST", body: tresc });
      if (!odp.ok) throw new Error(`Formularz: ${odp.status}`);
      setOddzwonimy(kiedyOddzwonimy());
      setStan("gotowy");
      idz(KONIEC);
    } catch {
      setStan("blad");
    }
  }

  const pole = (nazwa: Pole) => ({
    nazwa,
    value: dane[nazwa],
    blad: bledy[nazwa],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => ustaw(nazwa, e.target.value),
    onBlur: () => sprawdzPoWyjsciu(nazwa),
  });

  const poleOpisu = {
    id: "opis",
    name: "opis",
    maxLength: 2000,
    value: dane.opis,
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => ustaw("opis", e.target.value),
  };

  // Cofnięcie z lewej, przejście dalej z prawej; na telefonie główny przycisk u góry.
  const nawigacja = (glowny: ReactNode) => (
    <div className="mt-auto flex flex-col-reverse gap-2 pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <button
        type="button"
        onClick={cofnij}
        disabled={stan === "wysylanie"}
        className="group inline-flex min-h-11 items-center justify-center gap-2 font-semibold text-tekst-2 transition-colors duration-300 hover:text-czern sm:pr-3"
      >
        <ArrowLeft
          aria-hidden="true"
          className="size-[18px] transition-transform duration-500 ease-[var(--ease-miekki)] group-hover:-translate-x-1"
        />
        Wstecz
      </button>
      {glowny}
    </div>
  );

  const wysylanie = stan === "wysylanie";

  return (
    <div data-bez-pojaw className="rounded-2xl bg-zielony p-2 text-czern">
      <p className="px-4 pt-3 pb-4 font-display text-[22px] leading-tight font-extrabold text-white sm:px-6 sm:pt-4 sm:pb-5 sm:text-2xl">
        {krok === KONIEC ? "Zgłoszenie wysłane" : "Zostaw zgłoszenie, oddzwonimy"}
      </p>
      <form
        ref={formularz}
        onSubmit={wyslij}
        noValidate
        aria-label="Zgłoszenie"
        className="scroll-mt-28 rounded-xl bg-karta p-5 sm:p-7"
      >
        <div className={`transition-[opacity,visibility] duration-300 ${krok === KONIEC ? "invisible opacity-0" : ""}`}>
          <p className="liczby text-sm text-tekst-2">Krok {numerKroku(krok)} z 3</p>
          <div aria-hidden="true" className="mt-2 grid grid-cols-3 gap-1.5">
            {[1, 2, 3].map((n) => (
              <span key={n} className="h-1 overflow-hidden rounded-full bg-tlo-2">
                <span
                  className={`block h-full origin-left rounded-full bg-zielony transition-transform duration-700 ease-[var(--ease-miekki)] motion-reduce:transition-none ${
                    n <= numerKroku(krok) ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 grid">
          <Ekran nr={WYBOR} krok={krok}>
            <h3 id="krok-1" tabIndex={-1} className={tytulKroku}>
              Co się stało?
            </h3>
            <div role="group" aria-labelledby="krok-1" className="mt-5 grid flex-1 auto-rows-fr gap-2 sm:grid-cols-2">
              {[...sytuacje.map((s) => s.tytul as string), INNE].map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={dane.sytuacja === t}
                  onClick={() => wybierz(t)}
                  className={`group ${wybor} min-h-[52px] px-4 py-2 text-[16px] leading-snug sm:text-[17px] ${wyborStan(dane.sytuacja === t)} ${
                    t === INNE ? "sm:col-span-2" : ""
                  }`}
                >
                  {t}
                  {dane.sytuacja === t ? (
                    <Check aria-hidden="true" className="size-[18px] shrink-0" strokeWidth={2.4} />
                  ) : (
                    <ArrowRight
                      aria-hidden="true"
                      className="size-[18px] shrink-0 text-tekst-3 transition-[transform,color] duration-300 ease-[var(--ease-miekki)] group-hover:translate-x-0.5 group-hover:text-zielony"
                    />
                  )}
                </button>
              ))}
            </div>
          </Ekran>

          <Ekran nr={OPIS} krok={krok}>
            <h3 id="krok-opis" className={tytulKroku}>
              Napisz, co się stało
            </h3>
            <p className="mt-2 text-tekst-2">Wystarczy jedno lub dwa zdania.</p>
            {inne ? (
              <textarea
                {...poleOpisu}
                required
                aria-labelledby="krok-opis"
                aria-invalid={bledy.opis ? true : undefined}
                aria-describedby={bledy.opis ? "blad-opis" : undefined}
                className="pole mt-5 min-h-40 flex-1 resize-none max-sm:max-h-44"
              />
            ) : null}
            <Blad id="blad-opis" tresc={bledy.opis} />
            {nawigacja(<PrzyciskWyslij wariant="obrys">Dalej</PrzyciskWyslij>)}
          </Ekran>

          <Ekran nr={MIEJSCE} krok={krok}>
            <h3 tabIndex={-1} className={tytulKroku}>
              Gdzie mamy przyjechać?
            </h3>
            <div className="mt-5">
              <PoleTekstowe
                {...pole("miejscowosc")}
                etykieta="Miejscowość"
                type="text"
                maxLength={120}
                autoComplete="address-level2"
              />
              <div role="group" aria-label="Wybierz miasto" className="mt-3 flex flex-wrap gap-2">
                {GLOWNE_MIASTA.map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={dane.miejscowosc === m}
                    onClick={() => ustaw("miejscowosc", m)}
                    className={`${wybor} min-h-11 px-4 text-[15px] ${wyborStan(dane.miejscowosc === m)}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            {inne ? null : (
              <div className="mt-5">
                <label htmlFor="opis" className="block text-[15px] font-semibold">
                  Chcesz coś dodać?
                  <span className="font-normal text-tekst-2"> (nieobowiązkowo)</span>
                </label>
                <textarea {...poleOpisu} rows={3} className="pole mt-2 resize-none" />
              </div>
            )}
            {nawigacja(<PrzyciskWyslij wariant="obrys">Dalej</PrzyciskWyslij>)}
          </Ekran>

          <Ekran nr={OSOBA} krok={krok}>
            <h3 tabIndex={-1} className={tytulKroku}>
              Do kogo oddzwonić?
            </h3>
            <div className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <PoleTekstowe {...pole("imie")} etykieta="Imię" type="text" maxLength={60} autoComplete="given-name" />
                <PoleTekstowe
                  {...pole("nazwisko")}
                  etykieta="Nazwisko"
                  type="text"
                  maxLength={80}
                  autoComplete="family-name"
                />
              </div>
              <PoleTekstowe
                {...pole("telefon")}
                etykieta="Numer telefonu"
                type="tel"
                inputMode="tel"
                maxLength={40}
                autoComplete="tel"
              />
              <PoleTekstowe
                {...pole("email")}
                etykieta="E-mail"
                nieobowiazkowe
                type="email"
                inputMode="email"
                maxLength={200}
                autoComplete="email"
              />
            </div>
            {nawigacja(
              <PrzyciskWyslij wariant="zielony" zajety={wysylanie}>
                {wysylanie ? "Wysyłamy…" : "Poproś o kontakt"}
              </PrzyciskWyslij>,
            )}
            {stan === "blad" ? (
              <p role="alert" className="mt-4 text-sm font-medium text-blad">
                Nie udało się wysłać. Spróbuj jeszcze raz albo zadzwoń:{" "}
                <a href={firma.telefonHref} className="liczby whitespace-nowrap underline underline-offset-2">
                  {firma.telefon}
                </a>
                .
              </p>
            ) : null}
            <p className="mt-4 text-sm leading-relaxed text-tekst-2">
              Dane wykorzystamy tylko do kontaktu w tej sprawie. Szczegóły w{" "}
              <a
                href="/polityka-prywatnosci"
                className="underline underline-offset-2 transition-colors hover:text-czern"
              >
                polityce prywatności
              </a>
              .
            </p>
          </Ekran>

          <Ekran nr={KONIEC} krok={krok}>
            <span className="-mt-14 grid size-14 place-items-center rounded-full bg-zielony text-white">
              <Check aria-hidden="true" className="size-7" strokeWidth={2.6} />
            </span>
            <h3 tabIndex={-1} className={`mt-5 ${tytulKroku}`}>
              Dziękujemy, mamy Twoje zgłoszenie
            </h3>
            <p className="mt-2 text-tekst-2">{oddzwonimy}</p>
            <dl className="mt-6 divide-y divide-linia border-y border-linia">
              {[
                ["Sprawa", inne ? dane.opis : dane.sytuacja],
                ["Miejscowość", dane.miejscowosc],
                ["Telefon", dane.telefon],
              ].map(([etykieta, wartosc]) => (
                <div key={etykieta} className="flex justify-between gap-6 py-3">
                  <dt className="text-tekst-2">{etykieta}</dt>
                  <dd className="liczby line-clamp-2 min-w-0 text-right font-semibold break-words">{wartosc}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto pt-6">
              <p className="mb-3 text-tekst-2">Jeśli sprawa jest pilna, zadzwoń od razu.</p>
              <PrzyciskOdslon href={firma.telefonHref} className="w-full sm:w-auto">
                Zadzwoń: <span className="liczby">{firma.telefon}</span>
              </PrzyciskOdslon>
            </div>
          </Ekran>
        </div>
        <input ref={pulapka} type="text" name="firma_www" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </form>
    </div>
  );
}
