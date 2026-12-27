import type { Metadata } from "next";
import { Cyfry404 } from "@/components/Cyfry404";
import { Dokument } from "@/components/Dokument";
import { Naglowek } from "@/components/Naglowek";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { Stopka } from "@/components/Stopka";
import { firma } from "@/lib/dane";

export { viewport } from "./layout";

// Osobny dokument, bo zwykłe not-found.tsx Next.js dołącza w całości do każdej podstrony.
export const metadata: Metadata = {
  title: "Nie ma takiej strony | Pogotowie Sanitarne",
};

const uslugi = [
  ["Sprzątanie po zgonie", "/sprzatanie-po-zgonie"],
  ["Sprzątanie po zalaniu", "/sprzatanie-po-zalaniu"],
  ["Sprzątanie po pożarze", "/sprzatanie-po-pozarze"],
  ["Sprzątanie z\u00a0ubezpieczenia", "/sprzatanie-z-ubezpieczenia"],
] as const;

export default function NieMaStrony() {
  return (
    <Dokument>
      <Naglowek sciezka="" />
      <main id="tresc">
        <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 pb-14 sm:px-4 sm:pt-4 lg:pb-24">
          <div className="flex flex-col overflow-clip rounded-2xl bg-zielony-ciemny text-white">
            <div className="wrap pt-7 sm:pt-10 lg:order-last lg:pt-0">
              <Cyfry404 />
            </div>
            <div className="wrap grid gap-10 pt-7 pb-14 sm:pt-10 sm:pb-16 lg:grid-cols-2 lg:gap-16 lg:pt-16 lg:pb-16">
              <div>
                <h1 id="h1" className="text-[40px] leading-[1.03] sm:text-[52px] xl:text-[64px]">
                  Nie ma takiej strony
                </h1>
                <p className="mt-5 max-w-[480px] text-lg text-na-zielonym">
                  Adres jest błędny albo strona została przeniesiona. Jeśli potrzebujesz pomocy, zadzwoń, odbieramy
                  codziennie od 8 do&nbsp;20.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PrzyciskOdslon href={firma.telefonHref} className="w-full sm:w-auto">
                    Zadzwoń: <span className="liczby">{firma.telefon}</span>
                  </PrzyciskOdslon>
                  <PrzyciskOdslon href="/" wariant="jasny" className="w-full sm:w-auto">
                    Strona główna
                  </PrzyciskOdslon>
                </div>
              </div>
              <nav aria-label="Główne usługi">
                <ul className="border-b border-white/20">
                  {uslugi.map(([nazwa, href]) => (
                    <li key={href} className="border-t border-white/20">
                      <a
                        href={href}
                        className="group flex min-h-16 items-center py-4 font-display text-[22px] leading-tight font-extrabold sm:text-[28px]"
                      >
                        <span className="podkreslenie">{nazwa}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>
      </main>
      <Stopka />
    </Dokument>
  );
}
