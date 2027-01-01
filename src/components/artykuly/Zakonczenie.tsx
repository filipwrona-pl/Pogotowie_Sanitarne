import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { artykuly } from "@/artykuly";
import type { Artykul } from "@/artykuly/typy";
import Image from "@/components/Zdjecie";
import { firma } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import { prace as poPozarze } from "@/podstrony/sprzatanie-po-pozarze/tresc";
import { prace as poZalaniu } from "@/podstrony/sprzatanie-po-zalaniu/tresc";
import { prace as poZgonie } from "@/podstrony/sprzatanie-po-zgonie/tresc";
import { Kontakt } from "../Kontakt";
import { PrzyciskOdslon } from "../PrzyciskOdslon";
import { ListaPytan } from "../Pytania";
import { zeZnacznikami } from "./Czesci";

// Pierwsza praca to nazwa usługi, która jest już w nagłówku.
const PRACE: Record<string, { nazwa: string; slug?: string }[]> = {
  "sprzatanie-po-zgonie": poZgonie.prace.slice(1),
  "sprzatanie-po-zalaniu": poZalaniu.slice(1),
  "sprzatanie-po-pozarze": poPozarze.prace.slice(1),
};

// Zakończenie każdego artykułu: usługa, pytania, następny artykuł, formularz.
export function Zakonczenie({ a }: { a: Artykul }) {
  const nastepny = artykuly.find((x) => x.slug === a.nastepny);
  if (!nastepny) throw new Error(`Brak artykułu ${a.nastepny}, wskazanego w ${a.slug}`);

  return (
    <>
      <section aria-labelledby="usluga-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl bg-zielony-ciemny py-12 text-white sm:py-16 lg:py-20">
          <div className="wrap grid gap-6 lg:grid-cols-2 lg:gap-16">
            <h2 id="usluga-h2" className="naglowek-sekcji">
              {bezSierot(a.usluga.nazwa)}
            </h2>
            <div>
              <p className="text-lg">{bezSierot(a.usluga.opis)}</p>
              <ul className="mt-5 border-b border-white/20">
                {(PRACE[a.usluga.slug] ?? []).map(({ nazwa, slug }) => (
                  <li key={nazwa} className="border-t border-white/20">
                    <a href={`/${slug ?? a.usluga.slug}`} className="group flex items-center justify-between gap-4 py-3 font-display text-[22px] leading-tight font-extrabold">
                      <span className="podkreslenie">{bezSierot(nazwa)}</span>
                      <ArrowRight aria-hidden="true" className="strzalka size-5 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
                <PrzyciskOdslon href={firma.telefonHref} className="w-full sm:w-auto">
                  Zadzwoń: <span className="liczby">{firma.telefon}</span>
                </PrzyciskOdslon>
                <PrzyciskOdslon href="#kontakt" wariant="jasny" className="w-full sm:w-auto">
                  Poproś o kontakt
                </PrzyciskOdslon>
              </div>
              <p className="mt-6 text-base text-na-zielonym sm:mt-8 [&_a]:font-semibold [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4 [&_a:hover]:decoration-2">
                {zeZnacznikami(a.usluga.lokalnie)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="pytania-h2" className="py-14 sm:py-20 lg:py-28">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 id="pytania-h2" className="naglowek-sekcji">
            {bezSierot(a.tytulPytan)}
          </h2>
          <ListaPytan lista={a.pytania} />
        </div>
      </section>

      <section aria-labelledby="nastepny-h2" className="wrap pb-14 sm:pb-20 lg:pb-28">
        <h2 id="nastepny-h2" className="naglowek-sekcji">
          Następny artykuł
        </h2>
        <a href={`/blog/${nastepny.slug}`} className="art-nastepny group">
          <span className="art-nastepny-tytul">{bezSierot(nastepny.tytul)}</span>
          <span className="art-nastepny-zdjecie">
            <Image
              src={nastepny.zdjecie}
              alt=""
              sizes="(min-width: 1280px) 463px, (min-width: 1024px) 38vw, 95vw"
              placeholder="blur"
              style={{ objectPosition: nastepny.kadr }}
            />
          </span>
        </a>
        <Link href="/blog" className="group mt-5 inline-flex min-h-11 items-center text-lg font-semibold text-zielony-ciemny lg:mt-8">
          <span className="podkreslenie">Wszystkie artykuły</span>
        </Link>
      </section>

      <Kontakt sytuacja={a.sytuacja} />
    </>
  );
}
