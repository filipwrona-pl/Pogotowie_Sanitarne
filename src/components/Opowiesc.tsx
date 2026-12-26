"use client";

import { Fragment, useEffect, useRef } from "react";

// Akapit opowieści: tekst ciemnieje litera po literze, w miarę czytania.
// Litery nie są pocięte na osobne elementy: przejście
// robi maska na słowie, więc czytniki ekranu i wyszukiwarki widzą zwykły tekst.
// Raz odczytane słowo zostaje czarne, także po cofnięciu strony. Tekst jest w HTML od razu
// w pełnym kolorze, więc bez skryptu i przy ograniczonym ruchu po prostu go widać.
// Część w **gwiazdkach** jest pogrubiona.
const BLADY = 0.58; // kontrast z tłem co najmniej 4,5:1
const MIEKKOSC = 4; // ile liter naraz jest w trakcie ciemnienia

// Jednoliterowe „i”, „z”, „w” trzymają się następnego słowa, żeby nie wisiały na końcu linijki.
const bezWiszacych = (t: string) => t.replace(/(^| )([aiouwz]) /gi, "$1$2\u00a0");

export function Opowiesc({
  tekst,
  odTabletu = false,
  className = "",
}: {
  tekst: string;
  odTabletu?: boolean; // na telefonie zwykły tekst, bez ciemnienia
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (odTabletu && !window.matchMedia("(min-width: 768px)").matches) return;
    const slowa = [...el.querySelectorAll<HTMLElement>("[data-slowo]")];
    // Pozycja początku każdego słowa liczona w literach.
    let razem = 0;
    const miejsca = slowa.map((s) => {
      const start = razem;
      const ile = s.textContent?.length ?? 1;
      razem += ile + 1;
      return { start, ile };
    });
    let klatka = 0;
    let teraz = 0;
    // Następny akapit czeka, aż poprzedni zostanie doczytany.
    const poprzedni = el.previousElementSibling;
    el.dataset.czyta = "";

    const licz = () => {
      klatka = 0;
      const czeka = poprzedni?.hasAttribute("data-czyta");
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      // Start: góra akapitu na 88% ekranu. Koniec: jego dół na 62%, czyli przed środkiem.
      const droga = h * 0.26 + r.height;
      const cel = czeka
        ? teraz
        : Math.min(1, Math.max(teraz, (h * 0.88 - r.top) / droga));
      teraz += (cel - teraz) * 0.16;
      if (cel - teraz < 0.002) teraz = cel;
      else klatka = requestAnimationFrame(licz);
      const czolo = teraz * (razem + MIEKKOSC);
      slowa.forEach((s, i) => {
        const { start, ile } = miejsca[i];
        const koncowka = czolo - start; // ile liter od początku słowa doszła czerń
        const gotowe = koncowka >= ile + MIEKKOSC;
        const wTrakcie = koncowka > 0 && !gotowe;
        s.style.opacity = koncowka <= 0 ? String(BLADY) : "";
        s.style.maskImage = wTrakcie
          ? `linear-gradient(90deg, #000 ${(((koncowka - MIEKKOSC) / ile) * 100).toFixed(1)}%, rgb(0 0 0 / ${BLADY}) ${((koncowka / ile) * 100).toFixed(1)}%)`
          : "";
      });
      if (teraz === 1) {
        koniec();
        el.nextElementSibling?.dispatchEvent(new Event("czytaj"));
      }
    };
    const naPrzewijanie = () => {
      if (!klatka) klatka = requestAnimationFrame(licz);
    };
    const koniec = () => {
      delete el.dataset.czyta;
      el.removeEventListener("czytaj", naPrzewijanie);
      window.removeEventListener("scroll", naPrzewijanie);
      window.removeEventListener("resize", naPrzewijanie);
    };
    el.addEventListener("czytaj", naPrzewijanie);
    window.addEventListener("scroll", naPrzewijanie, { passive: true });
    window.addEventListener("resize", naPrzewijanie);
    licz();
    return () => {
      koniec();
      cancelAnimationFrame(klatka);
      slowa.forEach((s) => {
        s.style.opacity = "";
        s.style.maskImage = "";
      });
    };
  }, [odTabletu]);

  return (
    <p
      ref={ref}
      data-bez-pojaw
      className={`text-[22px] leading-[1.35] text-pretty sm:text-[28px] xl:text-[36px] xl:leading-[1.3] ${className}`}
    >
      {bezWiszacych(tekst).split("**").map((czesc, i) => {
        const tresc = czesc
          .split(/( )/)
          .map((s, j) =>
            s.trim() ? (
              <span key={j} data-slowo>
                {s}
              </span>
            ) : (
              <Fragment key={j}>{s}</Fragment>
            ),
          );
        return i % 2 ? (
          <strong key={i} className="font-semibold">
            {tresc}
          </strong>
        ) : (
          <Fragment key={i}>{tresc}</Fragment>
        );
      })}
    </p>
  );
}
