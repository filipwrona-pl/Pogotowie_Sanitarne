"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { bezSierot } from "@/lib/tekst";
import { useWejscie } from "@/lib/uzyjWejscia";
import { KROKI, PRZYKLAD, type Znak } from "./kroki";
import s from "./style.module.css";

const PRZYCISKI: Znak[] = ["zgon", "woda", "pozar", "rzeczy", "brud", "polisa"];
const LAGODNIE = "cubic-bezier(0.22, 1, 0.36, 1)";

const slowo = (i: number, ile: number) => {
  if (ile === 1) return "Zacznij tutaj";
  if (i === 0) return "Najpierw";
  return i === ile - 1 && ile > 2 ? "Na końcu" : "Potem";
};

const spokojnie = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const pismo = (el: Element) => parseFloat(getComputedStyle(el).fontSize);

// Kolejność pasków zależy od tego, co zaznaczono. `nazwy` to nazwy usług według adresu, a `children` stoi pod listą i przesuwa się razem z nią.
export function Kolejnosc({ nazwy, children }: { nazwy: Record<string, string>; children: ReactNode }) {
  const [znaki, setZnaki] = useState<Znak[]>(PRZYKLAD);
  const [przyklad, setPrzyklad] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const lista = useRef<HTMLOListElement>(null);
  const przed = useRef<Map<Element, { y: number; pismo: number }> | null>(null);

  const jest = (z: Znak) => znaki.includes(z);
  const wybrane = KROKI.filter((k) => jest(k.znak));
  const reszta = KROKI.filter((k) => !jest(k.znak));

  const ruchome = () => [...(ref.current?.querySelectorAll("[data-ruch]") ?? [])];

  function zmien(nowe: Znak[]) {
    delete lista.current?.dataset.wejscie;
    if (!spokojnie()) {
      przed.current = new Map(
        ruchome().map((el) => [el, { y: el.getBoundingClientRect().top, pismo: pismo(el.querySelector("h3") ?? el) }]),
      );
    }
    setPrzyklad(false);
    setZnaki(nowe);
  }

  // Pierwsze kliknięcie zastępuje przykład własnym wyborem.
  const przelacz = (z: Znak) => zmien(przyklad ? [z] : jest(z) ? znaki.filter((x) => x !== z) : [...znaki, z]);

  // Paski przejeżdżają ze starego miejsca na nowe, a nazwa rośnie albo maleje razem z nimi.
  useLayoutEffect(() => {
    const stare = przed.current;
    if (!stare) return;
    przed.current = null;
    const elementy = ruchome();
    elementy.forEach((el) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.querySelector("h3")?.getAnimations().forEach((a) => a.cancel());
    });
    const nowe = elementy.map((el) => el.getBoundingClientRect().top);
    elementy.forEach((el, i) => {
      const skad = stare.get(el);
      if (!skad) return;
      const opcje = { duration: 480, easing: LAGODNIE };
      const dy = skad.y - nowe[i];
      if (Math.abs(dy) > 1) el.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], opcje);
      const h3 = el.querySelector("h3");
      const skala = h3 ? skad.pismo / pismo(h3) : 1;
      if (h3 && skala !== 1) h3.animate([{ transform: `scale(${skala})` }, { transform: "none" }], opcje);
    });
  }, [znaki]);

  // Jedno wejście: wybrane paski dojeżdżają od dołu po kolei.
  useWejscie(lista);

  return (
    <div ref={ref} data-bez-pojaw>
      <div role="group" aria-label="Co się stało" className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:mt-10 xl:grid-cols-6">
        {PRZYCISKI.map((z) => (
          <button key={z} type="button" aria-pressed={jest(z)} onClick={() => przelacz(z)} className={s.znak}>
            <span className={s.pole} aria-hidden="true">
              <Check />
            </span>
            {bezSierot(KROKI.find((k) => k.znak === z)?.przycisk ?? "")}
          </button>
        ))}
      </div>
      <div className="mt-3 flex min-h-11 items-center justify-between gap-4 text-na-zielonym">
        <p>
          {przyklad
            ? bezSierot("To przykład: pożar, woda z gaszenia i polisa. Kliknij, co stało się u Ciebie.")
            : znaki.length
              ? "Możesz zaznaczyć kilka rzeczy."
              : "Zaznacz, co się stało, a ułożymy kolejność."}
        </p>
        {!przyklad && znaki.length > 0 && (
          <button type="button" onClick={() => zmien([])} className="min-h-11 shrink-0 font-semibold text-white underline underline-offset-4">
            Wyczyść
          </button>
        )}
      </div>
      <p className="sr-only" role="status">
        {!przyklad && wybrane.map((k, i) => `${slowo(i, wybrane.length)}: ${nazwy[k.slug]}.`).join(" ")}
      </p>

      <ol ref={lista} className={s.lista}>
        {[...wybrane, ...reszta].map((k, i) => {
          const wybrany = i < wybrane.length;
          return (
            <li key={k.znak} data-ruch className={wybrany ? s.wybrany : s.inny} data-miejsce={wybrany ? Math.min(i, 3) : undefined}>
              <div className="min-w-0">
                {wybrany && <p className={s.slowo}>{slowo(i, wybrane.length)}</p>}
                <h3 className={s.nazwa}>
                  <Link href={`/${k.slug}`}>
                    {bezSierot(nazwy[k.slug])}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </h3>
              </div>
              <p key={wybrany ? k.dlaczego(jest) : "kiedy"} className={s.opis}>
                {bezSierot(wybrany ? k.dlaczego(jest) : k.kiedy)}
              </p>
            </li>
          );
        })}
      </ol>

      {children}
    </div>
  );
}
