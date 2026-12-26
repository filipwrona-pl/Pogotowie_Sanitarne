import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { artykuly, dataSlownie } from "@/artykuly";
import type { Artykul, Blok, Rozdzial } from "@/artykuly/typy";
import { firma } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import { Kontakt } from "../Kontakt";
import { OcenaFixly } from "../OcenaFixly";
import { PrzyciskOdslon } from "../PrzyciskOdslon";
import { ListaPytan } from "../Pytania";
import { SpisTresci } from "../SpisTresci";

// Części wspólne dla wszystkich układów artykułu.

// Zamienia **pogrubienia** i [linki](/adres) na znaczniki.
export function zeZnacznikami(tekst: string): ReactNode[] {
  return bezSierot(tekst)
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/)
    .map((czesc, i) => {
      if (czesc.startsWith("**")) return <strong key={i}>{czesc.slice(2, -2)}</strong>;
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(czesc);
      if (link) {
        return (
          <a key={i} href={link[2]}>
            {link[1]}
          </a>
        );
      }
      return czesc;
    });
}

function Tresc({ blok }: { blok: Blok }) {
  if (blok.typ === "tekst") return <p>{zeZnacznikami(blok.tekst)}</p>;
  if (blok.typ === "lista") {
    return (
      <ul>
        {blok.punkty.map((p) => (
          <li key={p}>{zeZnacznikami(p)}</li>
        ))}
      </ul>
    );
  }
  if (blok.typ === "karty") {
    return blok.karty.map((k) => (
      <p key={k.tytul}>
        <strong>{k.tytul}.</strong> {zeZnacznikami(k.tekst)}
      </p>
    ));
  }
  if (blok.typ === "tabela") {
    return (
      <table className="art-tabela">
        <thead>
          <tr>
            {blok.kolumny.map((k) => (
              <th key={k} scope="col">
                {k}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {blok.wiersze.map(([pierwsza, ...reszta]) => (
            <tr key={pierwsza}>
              <th scope="row">{bezSierot(pierwsza)}</th>
              {reszta.map((t, i) => (
                <td key={t} data-kolumna={blok.kolumny[i + 1]}>
                  {bezSierot(t)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return (
    <figure>
      <Image src={blok.zdjecie} alt={blok.alt} sizes="(min-width: 1024px) 720px, 100vw" placeholder="blur" />
      <figcaption>{blok.podpis}</figcaption>
    </figure>
  );
}

export const Bloki = ({ bloki }: { bloki: Blok[] }) => bloki.map((b, i) => <Tresc key={i} blok={b} />);

export function rozdzial(a: Artykul, id: string): Rozdzial {
  const r = a.rozdzialy.find((x) => x.id === id);
  if (!r) throw new Error(`Brak rozdziału ${id} w artykule ${a.slug}`);
  return r;
}

// Rozdział podzielony na karty i pozostałe bloki przed nimi i po nich.
export function podziel(r: Rozdzial) {
  const i = r.bloki.findIndex((b) => b.typ === "karty");
  const b = r.bloki[i];
  if (b?.typ !== "karty") throw new Error(`Rozdział ${r.id} nie ma kart`);
  return { przed: r.bloki.slice(0, i), karty: b.karty, po: r.bloki.slice(i + 1) };
}

export function Tytul({ r, className = "" }: { r: Rozdzial; className?: string }) {
  return (
    <h2 id={r.id} className={`art-h2 ${className}`}>
      {bezSierot(r.tytul)}
    </h2>
  );
}

export function Okruszki({ a, ciemne = false }: { a: Artykul; ciemne?: boolean }) {
  return (
    <nav aria-label="Ścieżka" className={ciemne ? "text-na-czarnym" : "text-tekst-2"}>
      <Link
        href="/blog"
        className={`group inline-flex min-h-11 items-center font-semibold ${ciemne ? "text-white" : "text-zielony-ciemny"}`}
      >
        <span className="podkreslenie">Blog</span>
      </Link>
      <span aria-hidden="true" className="mx-2">
        /
      </span>
      {a.temat}
    </nav>
  );
}

// Drugi przycisk dopiero od 640 px, na telefonie wypchnąłby numer z pierwszego ekranu.
export function Telefon({ a, ciemne = false, className = "" }: { a: Artykul; ciemne?: boolean; className?: string }) {
  return (
    <div className={className}>
      <div data-hero-kontakt className="flex flex-wrap gap-3">
        <PrzyciskOdslon href={firma.telefonHref} className="w-full sm:w-auto">
          Zadzwoń: <span className="liczby">{firma.telefon}</span>
        </PrzyciskOdslon>
        <PrzyciskOdslon href="#kontakt" wariant={ciemne ? "jasny" : "obrys"} className="max-sm:hidden!">
          Poproś o kontakt
        </PrzyciskOdslon>
      </div>
      <p className="mt-3 text-base">{bezSierot(a.podTelefonem)} {firma.godziny}.</p>
      <OcenaFixly className="text-base" />
    </div>
  );
}

export function Podpis({ a, className = "text-tekst-2" }: { a: Artykul; className?: string }) {
  return (
    <p className={`text-base ${className}`}>
      {firma.nazwa}, <time dateTime={a.data}>{dataSlownie(a.data)}</time>
    </p>
  );
}

// Kolumna do czytania, a obok na komputerze spis treści jadący z ekranem.
export function ZeSpisem({ a, zPrawej = false, children }: { a: Artykul; zPrawej?: boolean; children: ReactNode }) {
  return (
    <div className={`wrap art-ze-spisem ${zPrawej ? "art-spis-z-prawej" : ""}`}>
      <aside aria-label="Spis treści" className="max-lg:hidden">
        <div className="art-spis">
          <SpisTresci rozdzialy={a.rozdzialy.map(({ id, tytul }) => ({ id, tytul: bezSierot(tytul) }))} />
        </div>
      </aside>
      <div className="blog-tresc art-kolumna">{children}</div>
    </div>
  );
}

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
              <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
                <PrzyciskOdslon href={firma.telefonHref} className="w-full sm:w-auto">
                  Zadzwoń: <span className="liczby">{firma.telefon}</span>
                </PrzyciskOdslon>
                <PrzyciskOdslon href="#kontakt" wariant="jasny" className="w-full sm:w-auto">
                  Poproś o kontakt
                </PrzyciskOdslon>
              </div>
              <p className="mt-6 text-base text-mieta-tekst sm:mt-8 [&_a]:font-semibold [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4 [&_a:hover]:decoration-2">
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
              sizes="(min-width: 1024px) 480px, 100vw"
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
