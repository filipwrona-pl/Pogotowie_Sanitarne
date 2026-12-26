import NextLink from "next/link";
import type { ReactNode } from "react";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma, grupyUslug, miasta } from "@/lib/dane";
import { statystyki } from "@/lib/pomiar";
import { LiteryLogo } from "./LiteryLogo";
import { Logo } from "./Logo";
import { UstawieniaStatystyk } from "./Zgoda";

// Stopka z dużą nazwą firmy na dole. Na komputerze dwa rzędy w jednej siatce: kontakt i opis firmy, usługi 2 × 2,
// miasta i firma.

const polozenieGrup = [
  "lg:col-start-2 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-3 lg:row-start-2",
];

const linkiFirmy = [
  { nazwa: "O nas", href: "/o-nas" },
  { nazwa: "Blog", href: "/blog" },
  { nazwa: "Kontakt", href: "/kontakt" },
  { nazwa: "Opinie na Fixly", href: firma.fixlyUrl },
];

// Na dotyku cały wiersz ma co najmniej 44 px wysokości, na komputerze lista jest ciaśniejsza.
function Link({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex min-h-11 items-center py-1 transition-colors duration-300 hover:text-zielony-na-czarnym lg:min-h-0 niski:py-0.5"
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
    >
      <span className="podkreslenie">{children}</span>
    </a>
  );
}

function Kolumna({
  tytul,
  href,
  linki,
  className = "",
}: {
  tytul: string;
  href?: string;
  linki: { nazwa: string; href: string }[];
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="text-[16px] leading-snug font-semibold text-zielony-na-czarnym">
        {href ? (
          <NextLink href={href} className="group inline-block max-lg:-my-2.5 max-lg:py-2.5">
            <span className="podkreslenie">{tytul}</span>
          </NextLink>
        ) : (
          tytul
        )}
      </p>
      <ul className="mt-2 lg:mt-3">
        {linki.map((l) => (
          <li key={l.nazwa}>
            <Link href={l.href}>{l.nazwa}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Stopka() {
  return (
    <footer className="flex min-h-svh flex-col rounded-t-[28px] bg-czern text-tlo">
      {/* Stopka zajmuje co najmniej cały ekran; zapas wysokości trafia nad linię z NIP-em.
          Panel leży nad nazwą (z-10) i przy końcu przewijania zjeżdża z niej do góry. */}
      <div className="relative z-10 flex flex-1 flex-col rounded-[28px] border-b border-linia-czarna bg-czern pt-14 pb-6 lg:pt-12 niski:pt-8 niski:pb-4">
        <div className="wrap">
          <div className="flex flex-col gap-8 border-b border-linia-czarna pb-10 md:flex-row md:items-center md:justify-between niski:pb-6">
            <NextLink href="/" aria-label="Pogotowie Sanitarne, strona główna" className="self-start md:self-auto">
              <Logo jasne />
            </NextLink>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <div>
                <p className="font-display text-[22px] leading-tight font-extrabold tracking-tight lg:text-[28px]">
                  Powiedz nam, co się stało
                </p>
                <p className="mt-1 text-sm text-na-czarnym">
                  Telefon alarmowy, {firma.godziny.toLowerCase()}
                </p>
              </div>
              <PrzyciskOdslon href={firma.telefonHref} className="w-full shrink-0 sm:w-auto">
                Zadzwoń: <span className="liczby">{firma.telefon}</span>
              </PrzyciskOdslon>
            </div>
          </div>
        </div>

        <div className="wrap">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-10 text-base leading-snug lg:grid-cols-[220px_1fr_1fr_130px] lg:gap-x-8 niski:gap-y-6 niski:pt-7 xl:grid-cols-[240px_1fr_1fr_150px] xl:gap-x-10">
            <Kolumna
              tytul="Biuro obsługi klienta"
              className="max-md:col-span-2 lg:col-start-1 lg:row-start-1"
              linki={[
                ...firma.biuro.map((n) => ({ nazwa: n, href: `tel:+48${n.replace(/\s/g, "")}` })),
                { nazwa: firma.email, href: `mailto:${firma.email}` },
              ]}
            />
            <p className="max-w-[420px] text-[16px] leading-relaxed text-na-czarnym max-md:col-span-2 lg:col-start-1 lg:row-start-2">
              Sprzątanie po zgonach, zalaniach i&nbsp;pożarach, dezynfekcja, dezynsekcja i&nbsp;prace przy
              budynkach. Działamy od&nbsp;{firma.odRoku}&nbsp;roku.
            </p>
            <nav aria-label="Stopka" className="contents">
              {grupyUslug.map((g, i) => (
                <Kolumna
                  key={g.nazwa}
                  tytul={g.nazwa}
                  href={g.slug && `/${g.slug}`}
                  className={polozenieGrup[i]}
                  linki={g.uslugi.map((u) => ({ nazwa: u.nazwa, href: `/${u.slug}` }))}
                />
              ))}
              <Kolumna
                tytul="Miasta"
                className="lg:col-start-4 lg:row-start-1"
                linki={miasta.map((m) => ({ nazwa: m.nazwa, href: `/${m.slug}` }))}
              />
              <Kolumna tytul="Firma" className="lg:col-start-4 lg:row-start-2" linki={linkiFirmy} />
            </nav>
          </div>
        </div>

        <div className="wrap mt-auto pt-12 niski:pt-7">
          <div className="flex flex-col gap-2 border-t border-linia-czarna pt-5 text-sm text-na-czarnym md:flex-row md:items-center md:justify-between">
            <p className="flex flex-wrap gap-x-6 gap-y-1">
              <span>© 2027 {firma.nazwa}</span>
              <span>
                {firma.biura[0].ulica}, {firma.biura[0].miasto}
              </span>
              <span className="whitespace-nowrap">NIP {firma.nip}</span>
            </p>
            <p className="flex flex-wrap gap-x-6">
              <Link href="/polityka-prywatnosci">Polityka prywatności</Link>
              {statystyki ? <UstawieniaStatystyk className="inline-flex min-h-11 cursor-pointer items-center py-1 transition-colors duration-300 hover:text-zielony-na-czarnym lg:min-h-0 niski:py-0.5" /> : null}
              <Link href="https://filipwrona.pl">Wykonanie: filipwrona.pl</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Nazwa przyklejona do dołu ekranu pod panelem: wyłania się spod niego,
          bez skryptu. Nazwa jest już w logo, więc czytniki ekranu tę ozdobną pomijają. */}
      <div
        className="sticky bottom-0 pt-8 pb-28 lg:pt-10 lg:pb-8 niski:pt-6 niski:pb-5"
        aria-hidden="true"
        data-bez-pojaw
      >
        <div className="wrap">
          {/* Litery z logo. Na komputerze jedna linia w proporcjach z logo. */}
          <div className="flex flex-col gap-3 md:flex-row md:justify-between md:gap-0">
            <LiteryLogo slowo="pogotowie" className="w-full text-zielony-na-czarnym md:w-[48.73%]" />
            <LiteryLogo slowo="sanitarne" className="w-full text-zielony md:w-[47.44%]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
