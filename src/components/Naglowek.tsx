import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import Image from "@/components/Zdjecie";
import { ArrowRight, ArrowUpRight, ChevronDown, Phone } from "lucide-react";
import { firma, grupyUslug, miasta } from "@/lib/dane";
import { PoNajechaniu } from "@/components/klient/PoNajechaniu";
import { RuchNaglowka } from "@/components/klient/RuchNaglowka";
import { naStart } from "@/lib/wybor";
import { Logo } from "./Logo";

const wybor = naStart("panel: menu: pozycja: grupa:0 mapa:");
const PANEL = "panel:uslugi panel:miasta";

const linkiProste = [
  ["O nas", "/o-nas"],
  ["Blog", "/blog"],
  ["Kontakt", "/kontakt"],
] as const;

// Bieżąca pozycja menu: sama strona albo podstrona w środku działu, np. artykuł na blogu.
const biezaca = (sciezka: string, href: string) =>
  sciezka === href ? "page" : sciezka.startsWith(`${href}/`) ? "true" : undefined;

// Przy wskazanym mieście pozostałe nazwy przygasają.
const inneMiasta = (slug: string) =>
  miasta.filter((m) => m.slug !== slug).map((m) => `mapa:${m.slug}`).join(" ");

// Duża nazwa grupy w mega menu. Wskazanie pokazuje jej usługi, a kliknięcie otwiera stronę grupy, jeśli grupa ją ma.
function NazwaGrupy({
  nazwa,
  href,
  biezaca,
  nr,
}: {
  nazwa: string;
  href?: string;
  biezaca?: "page" | "true";
  nr: string;
}) {
  const wspolne = {
    "data-grupa": "",
    "data-najechanie": nr,
    ...wybor.dla(nr),
    className:
      "group relative block text-left font-display text-[28px] leading-[1.15] font-extrabold tracking-tight transition-colors duration-300 xl:text-[36px] text-white/35 not-data-jest:hover:text-white/70 data-jest:text-white",
  };
  const srodek = (
    <>
      {/* Zielona kreska wysuwa się, nazwa odsuwa się w prawo (transform, więc nic się nie przełamuje). */}
      <span
        aria-hidden="true"
        className="absolute top-[0.6em] left-0 h-[3px] w-6 origin-left rounded-full bg-tlo transition-transform duration-500 ease-[var(--ease-miekki)] scale-x-0 group-data-jest:scale-x-100"
      />
      <span className="block transition-transform duration-500 ease-[var(--ease-miekki)] group-data-jest:translate-x-9">
        {nazwa}
      </span>
    </>
  );
  if (href)
    return (
      <a href={href} aria-current={biezaca} {...wspolne}>
        {srodek}
      </a>
    );
  return (
    <button type="button" {...wybor.opcja(nr)} {...wspolne}>
      {srodek}
    </button>
  );
}

// Pozycja menu na telefonie, która rozwija listę linków.
function PozycjaRozwijana({
  nazwa,
  id,
  kolejnosc,
  children,
}: {
  nazwa: string;
  id: string;
  kolejnosc: number;
  children: ReactNode;
}) {
  return (
    <li
      className="menu-pozycja flex flex-auto shrink-0 flex-col"
      style={{ "--i": kolejnosc } as CSSProperties}
    >
      <button
        type="button"
        {...wybor.opcja(`pozycja:${id}`, "aria-expanded")}
        aria-controls={id}
        className="group menu-wiersz flex w-full flex-1 items-center justify-between text-left font-display text-[28px] sm:text-[36px] font-extrabold tracking-tight active:text-zielony-ciemny"
      >
        {nazwa}
        <ChevronDown
          aria-hidden="true"
          className="size-5 transition-transform duration-300 ease-[var(--ease-miekki)] group-aria-expanded:rotate-180"
        />
      </button>
      <div
        id={id}
        {...wybor.dla(`pozycja:${id}`)}
        data-wylacz=""
        inert
        className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-[var(--ease-miekki)] motion-reduce:transition-none data-jest:grid-rows-[1fr]"
      >
        <div className="overflow-hidden">
          <div className="pt-1">{children}</div>
        </div>
      </div>
    </li>
  );
}

// Usługi jednej grupy w panelu menu.
function ListaUslug({ grupa, sciezka }: { grupa: (typeof grupyUslug)[number]; sciezka: string }) {
  return (
    <>
      <p className="menu-wejscie text-sm text-na-zielonym/70" style={{ "--d": "80ms" } as CSSProperties}>
        {grupa.krotko}
      </p>
      <ul className="mt-4 space-y-1">
        {grupa.uslugi.map((u, i) => (
          <li key={u.slug} className="menu-wejscie" style={{ "--d": `${120 + i * 45}ms` } as CSSProperties}>
            <a
              href={`/${u.slug}`}
              aria-current={biezaca(sciezka, `/${u.slug}`)}
              className="group -mx-3 block rounded-lg px-3 py-2.5 transition-colors duration-300 hover:bg-white/[0.07]"
            >
              <span className="flex items-center gap-1.5 text-[16px] font-semibold">
                {u.nazwa}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 -translate-x-1 text-tlo opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                />
              </span>
              <span className="block text-sm text-na-zielonym/80">{u.opis}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function Naglowek({ sciezka }: { sciezka: string }) {
  const wMiescie = miasta.some((m) => sciezka === `/${m.slug}`);
  const wUsludze = grupyUslug.some(
    (g) => sciezka === `/${g.slug}` || g.uslugi.some((u) => sciezka === `/${u.slug}`),
  );

  return (
    <RuchNaglowka>
      <a
        href="#tresc"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-czern focus:px-4 focus:py-3 focus:text-tlo"
      >
        Przejdź do treści
      </a>
      <header className="sticky top-0 z-50 h-[84px] has-data-schowany:pointer-events-none">
        {/* Czarna, pływająca wyspa: ten sam kształt co czarne sekcje (16 px).
            Mega menu rozwija się wewnątrz niej. */}
        <div
          data-naglowek
          {...wybor.dla(`${PANEL} menu:tak`)}
          className="wyspa-szklo absolute inset-x-3 top-3 mx-auto max-w-[1240px] overflow-clip rounded-2xl text-white sm:inset-x-4 data-jest:shadow-[0_14px_36px_rgb(13_16_14/0.22)] data-przewiniety:shadow-[0_14px_36px_rgb(13_16_14/0.22)]"
        >
          <div className="wrap flex h-[72px] items-center justify-between gap-6">
            <Link
              href="/"
              aria-label="Pogotowie Sanitarne, strona główna"
              className="relative z-10 flex shrink-0"
            >
              <Logo jasne />
            </Link>

            <nav aria-label="Główna" className="hidden lg:block">
              <ul className="flex items-center gap-1 text-[16px] font-medium">
                {(["uslugi", "miasta"] as const).map((p) => (
                  <li key={p}>
                    <button
                      type="button"
                      {...wybor.opcja(`panel:${p}`, "aria-expanded")}
                      data-panel={p}
                      aria-controls={`panel-${p}`}
                      data-biezace={(p === "miasta" ? wMiescie : wUsludze) || undefined}
                      className="group relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors duration-300 after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:rounded-full data-biezace:text-white data-biezace:after:bg-tlo text-white/85 not-aria-expanded:hover:bg-white/10 hover:text-white aria-expanded:bg-white/12 aria-expanded:text-white"
                    >
                      {p === "uslugi" ? "Usługi" : "Miasta"}
                      <ChevronDown
                        aria-hidden="true"
                        className="size-4 transition-transform duration-400 ease-[var(--ease-miekki)] group-aria-expanded:rotate-180"
                      />
                    </button>
                  </li>
                ))}
                {linkiProste.map(([nazwa, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      aria-current={biezaca(sciezka, href)}
                      className="relative inline-flex rounded-full px-4 py-2 text-white/85 transition-colors duration-300 after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:rounded-full hover:bg-white/10 hover:text-white aria-[current]:text-white aria-[current]:after:bg-tlo"
                    >
                      {nazwa}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden items-center gap-5 lg:flex">
              <a
                href={firma.telefonHref}
                className="odslon odslon-alarm odslon-maly odslon-lewo"
              >
                <span className="odslon-ikona-start" aria-hidden="true">
                  <Phone />
                </span>
                <span className="odslon-tekst liczby">{firma.telefon}</span>
                <span className="odslon-ikona" aria-hidden="true">
                  <Phone />
                </span>
              </a>
            </div>

            <div className="relative z-10 flex items-center gap-2 lg:hidden">
              <a
                href={firma.telefonHref}
                aria-label={`Zadzwoń: ${firma.telefon}`}
                className="naglowek-sluchawka przycisk przycisk-alarm size-12 min-h-0 p-0"
              >
                <Phone aria-hidden="true" className="size-5" />
              </a>
              <button
                type="button"
                {...wybor.opcja("menu:tak", "aria-expanded")}
                aria-controls="menu-mobilne"
                aria-label="Otwórz menu"
                className="group relative grid size-12 place-items-center rounded-lg border border-white/25 transition-[background-color,transform] duration-200 active:scale-95"
              >
                <span aria-hidden="true" className="relative block h-3.5 w-5">
                  <span
                    className="absolute top-0 left-0 block h-0.5 w-5 rounded-full bg-white transition-[top,rotate] duration-500 ease-[var(--ease-miekki)] group-aria-expanded:top-1.5 group-aria-expanded:rotate-45"
                  />
                  <span
                    className="absolute top-1.5 left-0 block h-0.5 w-5 rounded-full bg-white transition-[scale,opacity] duration-300 group-aria-expanded:scale-x-0 group-aria-expanded:opacity-0"
                  />
                  <span
                    className="absolute top-3 left-0 block h-0.5 w-5 rounded-full bg-white transition-[top,rotate] duration-500 ease-[var(--ease-miekki)] group-aria-expanded:top-1.5 group-aria-expanded:-rotate-45"
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Mega menu: pasek rozwija się w dół w panel
            w tym samym kolorze. Po lewej duże nazwy, wskazana świeci, reszta przygasa; obok usługi
            z grupy i jej zdjęcie (przy miastach: mapa z podświetlonym miastem). */}
          <div
            id="mega-menu"
            {...wybor.dla(PANEL)}
            data-wylacz=""
            inert
            className="hidden grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out data-jest:grid-rows-[1fr] data-jest:duration-500 data-jest:ease-[var(--ease-miekki)] lg:grid"
          >
            <div className="overflow-hidden">
              {/* Oba panele leżą w tej samej komórce siatki, więc mają jedną wysokość (wyższego
                  z nich); niewidoczny jest wyłączony z klawiatury i czytników ekranu. */}
              <div className="grid">
                <div
                  id="panel-uslugi"
                  data-panel="uslugi"
                  {...wybor.dla("panel:uslugi")}
                  data-wylacz=""
                  inert
                  className="wrap grid grid-cols-[1.15fr_1fr_0.85fr] gap-12 border-t border-white/10 pt-10 pb-12 [grid-area:1/1] not-data-jest:invisible"
                >
                  <div>
                    <p
                      className="menu-wejscie text-sm text-na-zielonym/70"
                      style={{ "--d": "60ms" } as CSSProperties}
                    >
                      Usługi
                    </p>
                    <ul className="mt-4 space-y-1">
                      {grupyUslug.map((g, i) => (
                        <li
                          key={g.nazwa}
                          className="menu-wejscie"
                          style={
                            {
                              "--d": `${100 + i * 55}ms`,
                            } as CSSProperties
                          }
                        >
                          <NazwaGrupy
                            nazwa={g.nazwa}
                            href={g.slug && `/${g.slug}`}
                            biezaca={biezaca(sciezka, `/${g.slug}`)}
                            nr={`grupa:${i}`}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Listy wszystkich grup leżą w jednej komórce, więc najdłuższa trzyma wysokość panelu. */}
                  <div className="grid">
                    {grupyUslug.map((g, i) => (
                      <div
                        key={g.nazwa}
                        data-uslugi-grupy=""
                        {...wybor.dla(`grupa:${i}`)}
                        className="[grid-area:1/1] not-data-jest:invisible"
                      >
                        <ListaUslug grupa={g} sciezka={sciezka} />
                      </div>
                    ))}
                  </div>
                  <div
                    className="menu-wejscie relative aspect-[4/5] max-h-[380px] self-start overflow-hidden rounded-xl"
                    style={{ "--d": "160ms" } as CSSProperties}
                  >
                    <PoNajechaniu>
                      {grupyUslug.map((g, i) => (
                        <Image
                          key={g.nazwa}
                          src={{ ...g.zdjecie, blurDataURL: undefined }}
                          alt={g.alt}
                          {...wybor.dla(`grupa:${i}`)}
                          fill
                          sizes={`${Math.max(320, Math.ceil((380 * g.zdjecie.width) / g.zdjecie.height))}px`}
                          className="scale-105 object-cover opacity-0 transition-[opacity,scale,visibility] duration-700 ease-[var(--ease-miekki)] not-data-jest:invisible data-jest:scale-100 data-jest:opacity-100"
                        />
                      ))}
                    </PoNajechaniu>
                  </div>
                </div>

                <div
                  id="panel-miasta"
                  data-panel="miasta"
                  {...wybor.dla("panel:miasta")}
                  data-wylacz=""
                  inert
                  className="wrap grid grid-cols-[1.15fr_1fr] gap-12 border-t border-white/10 pt-10 pb-12 [grid-area:1/1] not-data-jest:invisible"
                >
                  <div>
                    <p
                      className="menu-wejscie text-sm text-na-zielonym/70"
                      style={{ "--d": "60ms" } as CSSProperties}
                    >
                      Miasta
                    </p>
                    <ul data-miasta="" className="mt-4 space-y-1">
                      {miasta.map((m, i) => (
                        <li
                          key={m.slug}
                          className="menu-wejscie"
                          style={
                            {
                              "--d": `${100 + i * 55}ms`,
                            } as CSSProperties
                          }
                        >
                          <a
                            href={`/${m.slug}`}
                            aria-current={biezaca(sciezka, `/${m.slug}`)}
                            data-najechanie={`mapa:${m.slug}`}
                            {...wybor.dla(inneMiasta(m.slug))}
                            className="group inline-flex items-center gap-3 font-display text-[28px] leading-[1.15] font-extrabold tracking-tight transition-colors duration-300 xl:text-[36px] data-jest:text-white/35"
                          >
                            {m.nazwa}
                            <ArrowUpRight
                              aria-hidden="true"
                              className="strzalka strzalka-ukos size-6 text-tlo"
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div
                    className="menu-wejscie relative isolate h-[380px] w-full overflow-hidden rounded-xl bg-zielony-ciemny"
                    style={{ "--d": "160ms" } as CSSProperties}
                  >
                    <PoNajechaniu />
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10">
                <div className="wrap flex items-center justify-between gap-4 py-4 text-[16px] text-na-zielonym">
                  <p>
                    Nie wiesz, której usługi potrzebujesz? Opisz sytuację,
                    doradzimy.
                  </p>
                  <a
                    href={firma.telefonHref}
                    className="group inline-flex items-center gap-2 font-semibold text-white"
                  >
                    <Phone aria-hidden="true" className="size-4" />
                    <span className="podkreslenie liczby">
                      Zadzwoń: {firma.telefon}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Menu na telefonie i tablecie: wyspa rozwija się w dół, w środku biała karta z linkami
              i czerwony telefon. Zajmuje cały ekran, pozycje dzielą się wysokością karty.
              Przewija się tylko karta z rozwiniętymi usługami. */}
          <div
            id="menu-mobilne"
            {...wybor.dla("menu:tak")}
            data-wylacz=""
            inert
            className="menu-mobilne lg:hidden"
          >
            <div className="overflow-hidden">
              <div className="p-2 pt-0">
                <nav
                  aria-label="Menu"
                  {...wybor.dla("pozycja:menu-uslugi")}
                  className="menu-karta flex flex-col rounded-xl px-4 py-1 text-czern"
                >
                  <ul className="flex flex-1 flex-col divide-y divide-linia">
                    <PozycjaRozwijana
                      nazwa="Usługi"
                      id="menu-uslugi"
                      kolejnosc={0}
                    >
                      {grupyUslug.map((g) => (
                        <div key={g.nazwa} className="pt-4 pb-3 not-first:border-t not-first:border-linia-2 first:pt-1">
                          <p className="font-display text-[20px] leading-tight font-extrabold tracking-tight text-balance text-zielony-ciemny">
                            {g.slug ? (
                              <a
                                href={`/${g.slug}`}
                                aria-current={biezaca(sciezka, `/${g.slug}`)}
                                className="group flex min-h-11 items-center justify-between gap-3 aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-4"
                              >
                                {g.nazwa}
                                <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-zielony-ciemny" />
                              </a>
                            ) : (
                              g.nazwa
                            )}
                          </p>
                          <ul className="mt-1">
                            {g.uslugi.map((u) => (
                              <li key={u.slug}>
                                <a
                                  href={`/${u.slug}`}
                                  aria-current={biezaca(sciezka, `/${u.slug}`)}
                                  className="-mx-2 flex min-h-11 items-center rounded-lg px-2 text-[16px] text-tekst-2 active:bg-tlo-2 aria-[current]:font-semibold aria-[current]:text-zielony-ciemny"
                                >
                                  {u.nazwa}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </PozycjaRozwijana>
                    <PozycjaRozwijana
                      nazwa="Miasta"
                      id="menu-miasta"
                      kolejnosc={1}
                    >
                      <ul className="grid grid-cols-2 gap-1.5 pb-2">
                        {miasta.map((m) => (
                          <li
                            key={m.slug}
                            className={m.slug === "cala-polska" ? "col-span-2" : ""}
                          >
                            <a
                              href={`/${m.slug}`}
                              aria-current={biezaca(sciezka, `/${m.slug}`)}
                              className="flex min-h-11 items-center rounded-xl bg-zielony-ciemny px-4 font-display text-[18px] font-extrabold tracking-tight text-white transition-colors duration-200 active:bg-[#175d34] [@media(min-height:740px)]:min-h-16 [@media(min-height:740px)]:text-[20px]"
                            >
                              {m.nazwa}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </PozycjaRozwijana>
                    {linkiProste.map(([nazwa, href], i) => (
                      <li
                        key={href}
                        className="menu-pozycja flex flex-auto shrink-0 flex-col"
                        style={{ "--i": i + 2 } as CSSProperties}
                      >
                        <a
                          href={href}
                          aria-current={biezaca(sciezka, href)}
                          className="menu-wiersz flex flex-1 items-center font-display text-[28px] sm:text-[36px] font-extrabold tracking-tight decoration-zielony-ciemny decoration-3 underline-offset-6 active:text-zielony-ciemny aria-[current]:text-zielony-ciemny aria-[current]:underline"
                        >
                          {nazwa}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div
                  className="menu-pozycja mt-2"
                  style={{ "--i": 5 } as CSSProperties}
                >
                  <PrzyciskOdslon href={firma.telefonHref} className="w-full">
                    Zadzwoń: <span className="liczby">{firma.telefon}</span>
                  </PrzyciskOdslon>
                  <p className="menu-godziny pt-2.5 pb-1.5 text-center text-sm text-na-zielonym">
                    {firma.godziny}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Przyciemnienie strony pod otwartym mega menu. */}
      <div
        aria-hidden="true"
        {...wybor.dla(PANEL)}
        className="fixed inset-0 z-40 hidden bg-czern/40 lg:block invisible opacity-0 transition-[opacity,visibility] duration-300 data-jest:visible data-jest:opacity-100 data-jest:transition-opacity data-jest:duration-500"
      />

      {/* Przyciemnienie strony pod otwartym menu na telefonie; dotknięcie zamyka menu. */}
      <div
        aria-hidden="true"
        data-zamyka-menu=""
        {...wybor.dla("menu:tak")}
        className="fixed inset-0 z-[45] bg-czern/50 lg:hidden invisible opacity-0 transition-[opacity,visibility] duration-200 data-jest:visible data-jest:opacity-100 data-jest:transition-opacity data-jest:duration-400"
      />
    </RuchNaglowka>
  );
}
