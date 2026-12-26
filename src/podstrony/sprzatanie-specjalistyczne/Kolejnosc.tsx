"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma, grupyUslug } from "@/lib/dane";
import { bezSierot } from "@/lib/tekst";
import { KROKI, PRZYKLAD, type Znak } from "./kroki";
import s from "./style.module.css";

const uslugi = grupyUslug.find((g) => g.slug === "sprzatanie-specjalistyczne")?.uslugi ?? [];
const nazwa = (slug: string) => uslugi.find((u) => u.slug === slug)?.nazwa ?? "";
const PRZYCISKI: Znak[] = ["zgon", "woda", "pozar", "rzeczy", "brud", "polisa"];
const LAGODNIE = "cubic-bezier(0.22, 1, 0.36, 1)";

const slowo = (i: number, ile: number) => {
  if (ile === 1) return "Zacznij tutaj";
  if (i === 0) return "Najpierw";
  return i === ile - 1 && ile > 2 ? "Na końcu" : "Potem";
};

const spokojnie = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const pismo = (el: Element) => parseFloat(getComputedStyle(el).fontSize);

export function Kolejnosc() {
  const [znaki, setZnaki] = useState<Znak[]>(PRZYKLAD);
  const [przyklad, setPrzyklad] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const przed = useRef<Map<Element, { y: number; pismo: number }> | null>(null);

  const jest = (z: Znak) => znaki.includes(z);
  const wybrane = KROKI.filter((k) => jest(k.znak));
  const reszta = KROKI.filter((k) => !jest(k.znak));

  const ruchome = () => [...(ref.current?.querySelectorAll("[data-ruch]") ?? [])];

  function zmien(nowe: Znak[]) {
    delete ref.current?.querySelector("ol")?.dataset.wejscie;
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
  useEffect(() => {
    const lista = ref.current?.querySelector("ol");
    if (!lista || spokojnie() || lista.getBoundingClientRect().top < window.innerHeight) return;
    lista.dataset.wejscie = "czeka";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        lista.dataset.wejscie = "graj";
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    obserwator.observe(lista);
    return () => {
      obserwator.disconnect();
      delete lista.dataset.wejscie;
    };
  }, []);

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
      <div className="mt-3 flex min-h-11 items-center justify-between gap-4 text-mieta-tekst">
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
        {!przyklad && wybrane.map((k, i) => `${slowo(i, wybrane.length)}: ${nazwa(k.slug)}.`).join(" ")}
      </p>

      <ol className={s.lista}>
        {[...wybrane, ...reszta].map((k, i) => {
          const wybrany = i < wybrane.length;
          return (
            <li key={k.znak} data-ruch className={wybrany ? s.wybrany : s.inny} data-miejsce={wybrany ? Math.min(i, 3) : undefined}>
              <div className="min-w-0">
                {wybrany && <p className={s.slowo}>{slowo(i, wybrane.length)}</p>}
                <h3 className={s.nazwa}>
                  <Link href={`/${k.slug}`}>
                    {bezSierot(nazwa(k.slug))}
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

      <div data-ruch className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8 lg:mt-10">
        <PrzyciskOdslon href={firma.telefonHref} className="shrink-0 max-sm:w-full">
          Zadzwoń: <span className="liczby">{firma.telefon}</span>
        </PrzyciskOdslon>
        <p className="max-w-[34em] text-lg text-mieta-tekst">
          {bezSierot("Nie musisz znać nazwy usługi. Opowiedz, co widzisz, a my potwierdzimy kolejność.")}
        </p>
      </div>
    </div>
  );
}
