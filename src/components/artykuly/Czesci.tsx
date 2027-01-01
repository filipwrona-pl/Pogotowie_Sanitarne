import Image from "@/components/Zdjecie";
import Link from "next/link";
import type { ReactNode } from "react";
import { dataSlownie } from "@/artykuly";
import type { Artykul, Blok, Rozdzial } from "@/artykuly/typy";
import { firma } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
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
