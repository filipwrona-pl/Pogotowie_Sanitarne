"use client";

import { useRef, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { firma, miasta, sytuacje } from "@/lib/dane";
import { pelnyEmail, pelnyNumer, zlaLiczbaCyfr } from "@/lib/telefon";
import { zapamietajZgloszenie } from "@/lib/zgloszenie";
import { zdarzenie } from "@/lib/zgoda";

type Stan = "gotowy" | "wysylanie" | "blad" | "limit";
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
const OSTRZEZENIE = "Nie podawaj informacji o zdrowiu ani nazwisk innych osób.";
const PUSTE: Dane = { sytuacja: "", miejscowosc: "", opis: "", imie: "", nazwisko: "", telefon: "", email: "" };
const GLOWNE_MIASTA = miasta.map((m) => m.nazwa).filter((n) => n !== "Cała Polska");

// Ekrany leżą jeden na drugim w tej samej komórce siatki, więc karta ma stałą wysokość.
// Na telefonie wysokość dopasowuje się do kroku (.ekran w globals.css).
// OPIS pojawia się tylko po wybraniu „Coś innego” i należy jeszcze do kroku 1.
const WYBOR = 1;
const OPIS = 2;
const MIEJSCE = 3;
const OSOBA = 4;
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
      return !pelnyNumer(w) ? "Wpisz cały numer telefonu, 9 cyfr." : "";
    case "email":
      return w && !pelnyEmail(w) ? "Sprawdź adres, na przykład jan@poczta.pl." : "";
    default:
      return "";
  }
}

function kiedyOddzwonimy() {
  const godzina = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Warsaw", hour: "2-digit", hourCycle: "h23" }).format(new Date()),
  );
  if (godzina < 8) return "Oddzwonimy dziś po 8:00. Telefon odbieramy codziennie od 8 do 20.";
  if (godzina >= 20) return "Oddzwonimy jutro po 8:00. Telefon odbieramy codziennie od 8 do 20.";
  return "Oddzwonimy na podany numer. Jeśli sprawa jest pilna, zadzwoń od razu.";
}

// Ustawia kartę tak, żeby przycisk kroku był na ekranie. Poniżej 1024 px dół zajmuje pasek z telefonem.
// Krok wyższy niż miejsce między nagłówkiem a paskiem równa się do przycisku.
const NAGLOWEK = 96;
const PASEK = 84;
const LIMIT_CZASU = 15_000;

function pokazKrok(formularz: HTMLFormElement, nr: number) {
  const gora = formularz.getBoundingClientRect().top;
  const ekran = formularz.querySelector<HTMLElement>(`[data-ekran="${nr}"]`);
  if (!ekran) return;
  if (window.matchMedia("(min-width: 1024px)").matches) {
    if (gora < NAGLOWEK) formularz.scrollIntoView({ block: "start" });
    return;
  }
  // Wysokość ekranu jeszcze się animuje, więc położenie przycisku liczone jest od jego góry.
  const goraEkranu = ekran.getBoundingClientRect().top;
  const przycisk = ekran.querySelector('button[type="submit"]');
  const wysokosc = przycisk ? przycisk.getBoundingClientRect().bottom - goraEkranu : ekran.scrollHeight;
  const dol = goraEkranu + wysokosc + 2;
  // Telefon w poziomie nie ma dolnego paska, a krok jest wyższy niż ekran, więc widać go od góry.
  const poziomo = !document.querySelector<HTMLElement>(".pasek-mobilny")?.offsetHeight;
  const granica = window.innerHeight - (poziomo ? 12 : PASEK);
  if (gora >= NAGLOWEK && dol <= granica) return;
  if (poziomo && dol - goraEkranu > granica - NAGLOWEK) {
    window.scrollBy({ top: goraEkranu - NAGLOWEK });
    return;
  }
  window.scrollBy({ top: Math.max(gora - NAGLOWEK, dol - granica) });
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
function Blad({ id, tresc, kolor = "text-blad" }: { id: string; tresc?: string; kolor?: string }) {
  const [ostatnia, setOstatnia] = useState("");
  if (tresc && tresc !== ostatnia) setOstatnia(tresc);
  return (
    <div
      className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-[var(--ease-miekki)] motion-reduce:transition-none ${
        tresc ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <p id={id} aria-live="polite" aria-hidden={!tresc} className={`overflow-hidden text-sm font-medium ${kolor}`}>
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
  uwaga,
  ...reszta
}: {
  nazwa: Pole;
  etykieta: string;
  nieobowiazkowe?: boolean;
  blad?: string;
  uwaga?: string;
} & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={nazwa} className="block text-[16px] font-semibold">
        {etykieta}
        {nieobowiazkowe ? <span className="font-normal text-tekst-2"> (nieobowiązkowo)</span> : null}
      </label>
      <input
        id={nazwa}
        name={nazwa}
        required={!nieobowiazkowe}
        aria-invalid={blad ? true : undefined}
        aria-describedby={blad ? `blad-${nazwa}` : uwaga ? `uwaga-${nazwa}` : undefined}
        className="pole mt-2"
        {...reszta}
      />
      <Blad id={`blad-${nazwa}`} tresc={blad} />
      {uwaga === undefined ? null : <Blad id={`uwaga-${nazwa}`} tresc={uwaga} kolor="text-czern" />}
    </div>
  );
}

function LinkPrawny({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="underline underline-offset-2 transition-colors hover:text-czern"
    >
      {children}
      <span className="sr-only"> (otwiera się w nowej karcie)</span>
    </a>
  );
}

const tytulKroku = "font-display text-[22px] leading-tight font-extrabold tracking-tight outline-none sm:text-[28px]";
const wybor =
  "flex items-center justify-between gap-3 rounded-lg border text-left font-semibold transition-[background-color,border-color,transform] duration-500 ease-[var(--ease-miekki)] active:scale-[0.98]";
const wyborStan = (wybrany: boolean) =>
  wybrany
    ? "border-zielony-ciemny bg-zielony-ciemny text-white"
    : "border-linia-2 bg-tlo hover:border-zielony-ciemny hover:bg-karta";

// Formularz w trzech krokach: co się stało, gdzie, do kogo oddzwonić.
// Poziom nagłówka karty: h2 tam, gdzie nad formularzem nie ma nagłówka sekcji.
// Podana sytuacja jest od razu wybrana, a formularz zaczyna się od miejscowości.
export function Formularz({
  naglowek: Naglowek = "p",
  sytuacja = "",
}: {
  naglowek?: "p" | "h2";
  sytuacja?: string;
}) {
  const [krok, setKrok] = useState(sytuacja ? MIEJSCE : WYBOR);
  const [dane, setDane] = useState<Dane>({ ...PUSTE, sytuacja });
  const [bledy, setBledy] = useState<Bledy>({});
  const [stan, setStan] = useState<Stan>("gotowy");
  // Uwaga o liczbie cyfr nie blokuje wysłania: zatrzymuje je raz, a ten sam numer można wysłać drugim kliknięciem.
  const [numerOpuszczony, setNumerOpuszczony] = useState(false);
  const [numerPotwierdzony, setNumerPotwierdzony] = useState("");
  const router = useRouter();
  const pulapka = useRef<HTMLInputElement>(null);
  const formularz = useRef<HTMLFormElement>(null);

  const inne = dane.sytuacja === INNE;
  const cyfry = zlaLiczbaCyfr(dane.telefon);
  const uwagaNumeru =
    cyfry && numerOpuszczony
      ? `Sprawdź numer: polski ma 9 cyfr, a ten ${cyfry}.${
          numerPotwierdzony === dane.telefon ? " Jeśli jest dobry, wyślij jeszcze raz." : ""
        }`
      : "";

  function ustaw(pole: Pole, wartosc: string) {
    const nowe = { ...dane, [pole]: wartosc };
    setDane(nowe);
    if (bledy[pole] && !bladPola(pole, nowe)) setBledy({ ...bledy, [pole]: "" });
  }

  function sprawdzPoWyjsciu(pole: Pole) {
    if (pole === "telefon") setNumerOpuszczony(true);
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
        if (f) pokazKrok(f, nr);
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
    if (stan === "wysylanie" || krok === WYBOR) return;
    if (krok === OPIS) {
      if (sprawdz(["opis"])) idz(MIEJSCE);
      return;
    }
    if (krok === MIEJSCE) {
      if (sprawdz(["miejscowosc"])) {
        idz(OSOBA);
        router.prefetch("/dziekujemy");
      }
      return;
    }
    if (!sprawdz(["imie", "nazwisko", "telefon", "email"])) return;
    if (cyfry && numerPotwierdzony !== dane.telefon) {
      setNumerOpuszczony(true);
      setNumerPotwierdzony(dane.telefon);
      document.getElementById("telefon")?.focus();
      return;
    }

    setStan("wysylanie");
    try {
      const tresc = new FormData();
      for (const [k, w] of Object.entries(dane)) tresc.set(k, w.trim());
      tresc.set("firma_www", pulapka.current?.value ?? "");
      tresc.set("strona", window.location.pathname);
      const odp = await fetch("/api/wycena", {
        method: "POST",
        body: tresc,
        signal: AbortSignal.timeout(LIMIT_CZASU),
      });
      if (odp.status === 429) {
        setStan("limit");
        return;
      }
      if (!odp.ok) throw new Error(`Formularz: ${odp.status}`);
      zapamietajZgloszenie({
        sprawa: inne ? dane.opis.trim() : dane.sytuacja,
        miejscowosc: dane.miejscowosc.trim(),
        telefon: dane.telefon.trim(),
        oddzwonimy: kiedyOddzwonimy(),
      });
      zdarzenie("generate_lead");
      // Przycisk zostaje zajęty do przejścia, więc zgłoszenia nie da się wysłać dwa razy.
      router.push("/dziekujemy");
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

  // Cofnięcie z lewej, przejście dalej z prawej. Na telefonie „Wstecz” stoi u góry karty, obok numeru kroku,
  // żeby cały krok mieścił się na ekranie.
  const wstecz = (klasa: string) => (
    <button
      type="button"
      onClick={cofnij}
      disabled={stan === "wysylanie"}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 font-semibold text-tekst-2 transition-colors duration-300 hover:text-czern ${klasa}`}
    >
      <ArrowLeft
        aria-hidden="true"
        className="size-[18px] transition-transform duration-500 ease-[var(--ease-miekki)] group-hover:-translate-x-1"
      />
      Wstecz
    </button>
  );
  const nawigacja = (glowny: ReactNode) => (
    <div className="mt-auto pt-4 sm:flex sm:items-center sm:justify-between sm:gap-4 sm:pt-6">
      {wstecz("max-sm:hidden sm:pr-3")}
      {glowny}
    </div>
  );

  const wysylanie = stan === "wysylanie";

  return (
    <div data-bez-pojaw className="@container rounded-2xl bg-zielony-ciemny p-2 text-czern">
      <div className="px-3 pt-2.5 pb-3 text-white sm:px-6 sm:pt-4 sm:pb-5">
        <Naglowek className="font-display text-[min(18px,5.85cqw)] leading-tight font-extrabold tracking-normal sm:text-[22px]">
          Zostaw zgłoszenie, oddzwonimy
        </Naglowek>
        <p className="mt-1 text-[16px] leading-snug sm:text-base">Po 20 też możesz napisać, oddzwonimy rano po 8.</p>
      </div>
      <form
        ref={formularz}
        onSubmit={wyslij}
        noValidate
        aria-label="Zgłoszenie"
        className="scroll-mt-28 rounded-xl bg-karta p-4 max-sm:overflow-clip sm:p-7"
      >
        <div>
          <div className="flex items-center justify-between">
            <p className="liczby text-sm text-tekst-2 max-sm:order-last">Krok {numerKroku(krok)} z 3</p>
            {wstecz(`-my-3 pr-3 text-[16px] sm:hidden ${krok === WYBOR ? "invisible" : ""}`)}
          </div>
          <div aria-hidden="true" className="mt-2 grid grid-cols-3 gap-1.5">
            {[1, 2, 3].map((n) => (
              <span key={n} className="h-1 overflow-hidden rounded-full bg-tlo-2">
                <span
                  className={`block h-full origin-left rounded-full bg-zielony-ciemny transition-transform duration-700 ease-[var(--ease-miekki)] motion-reduce:transition-none ${
                    n <= numerKroku(krok) ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 grid sm:mt-6">
          <Ekran nr={WYBOR} krok={krok}>
            <h3 id="krok-1" tabIndex={-1} className={tytulKroku}>
              <span className="sr-only">Krok 1 z 3: </span>
              Co się stało?
            </h3>
            <div role="group" aria-labelledby="krok-1" className="mt-3 grid flex-1 grid-cols-2 gap-2 sm:mt-5 sm:auto-rows-fr">
              {[...sytuacje.map((s) => s.tytul as string), INNE].map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={dane.sytuacja === t}
                  onClick={() => wybierz(t)}
                  className={`group ${wybor} min-h-[52px] px-3 py-2 text-[16px] leading-snug sm:px-4 sm:text-[16px] ${wyborStan(dane.sytuacja === t)} ${
                    t === INNE ? "col-span-2" : ""
                  }`}
                >
                  {t}
                  {dane.sytuacja === t ? (
                    <Check aria-hidden="true" className="size-[18px] shrink-0" strokeWidth={2.4} />
                  ) : (
                    <ArrowRight
                      aria-hidden="true"
                      className="size-[18px] shrink-0 text-tekst-3 max-sm:hidden transition-[transform,color] duration-300 ease-[var(--ease-miekki)] group-hover:translate-x-0.5 group-hover:text-zielony-ciemny"
                    />
                  )}
                </button>
              ))}
            </div>
          </Ekran>

          <Ekran nr={OPIS} krok={krok}>
            <h3 id="krok-opis" className={tytulKroku}>
              <span className="sr-only">Krok 1 z 3: </span>
              Napisz, co się stało
            </h3>
            <p className="mt-2 text-tekst-2">Wystarczy jedno lub dwa zdania. {OSTRZEZENIE}</p>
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
              <span className="sr-only">Krok 2 z 3: </span>
              Gdzie mamy przyjechać?
            </h3>
            {sytuacja ? (
              <p className="mt-1 text-tekst-2">
                {dane.sytuacja}.{" "}
                <button
                  type="button"
                  onClick={() => idz(WYBOR)}
                  className="relative font-semibold text-zielony-ciemny underline underline-offset-4 after:absolute after:-inset-x-2 after:-inset-y-2.5"
                >
                  Inna sprawa?
                </button>
              </p>
            ) : null}
            <div className="mt-3 sm:mt-5">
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
                    className={`${wybor} min-h-11 px-4 text-[16px] ${wyborStan(dane.miejscowosc === m)}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            {inne ? null : (
              <div className="mt-4 sm:mt-5">
                <label htmlFor="opis" className="block text-[16px] font-semibold">
                  Chcesz coś dodać?
                  <span className="font-normal text-tekst-2"> (nieobowiązkowo)</span>
                </label>
                <textarea
                  {...poleOpisu}
                  rows={3}
                  aria-describedby="opis-uwaga"
                  className="pole mt-2 resize-none max-sm:h-[60px]"
                />
                <p id="opis-uwaga" className="mt-1.5 text-sm leading-snug text-tekst-2">
                  {OSTRZEZENIE}
                </p>
              </div>
            )}
            {nawigacja(<PrzyciskWyslij wariant="obrys">Dalej</PrzyciskWyslij>)}
          </Ekran>

          <Ekran nr={OSOBA} krok={krok}>
            <h3 tabIndex={-1} className={tytulKroku}>
              <span className="sr-only">Krok 3 z 3: </span>
              Do kogo oddzwonić?
            </h3>
            <div className="mt-3 space-y-3 sm:mt-5 sm:space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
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
                uwaga={uwagaNumeru}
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
            {stan === "blad" || stan === "limit" ? (
              <p role="alert" className="mt-4 text-sm font-medium text-blad">
                {stan === "limit"
                  ? "Za dużo zgłoszeń w krótkim czasie. Spróbuj za 10 minut albo zadzwoń:"
                  : "Nie udało się wysłać. Spróbuj jeszcze raz albo zadzwoń:"}{" "}
                <a href={firma.telefonHref} className="liczby whitespace-nowrap underline underline-offset-2">
                  {firma.telefon}
                </a>
                .
              </p>
            ) : null}
            <p className="mt-3 text-sm leading-normal text-tekst-2 sm:mt-4 sm:leading-relaxed">
              Administratorem danych jest Pogotowie Sanitarne Bartłomiej Wójcik. Użyjemy ich, żeby odpowiedzieć na
              zgłoszenie i przygotować wycenę. Możesz poprosić o dostęp do danych, ich poprawienie lub usunięcie albo
              wnieść sprzeciw. Szczegóły są w <LinkPrawny href="/polityka-prywatnosci">polityce prywatności</LinkPrawny> i{" "}
              <LinkPrawny href="/polityka-prywatnosci#regulamin">regulaminie formularza</LinkPrawny>.
            </p>
          </Ekran>
        </div>
        <input ref={pulapka} type="text" name="firma_www" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </form>
    </div>
  );
}
