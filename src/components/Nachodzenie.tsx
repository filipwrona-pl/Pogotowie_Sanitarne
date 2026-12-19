"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Przejście z opinii do Realizacji:
// sekcja opinii zatrzymuje się, gdy jej dół dojdzie do dołu ekranu, i płynnie ciemnieje,
// a czarne Realizacje nachodzą na nią od dołu.
// Tylko na komputerze (od 1024 px) i bez ograniczonego ruchu; gdzie indziej zwykłe przewijanie.
// Przypięcie kończy się razem z tym opakowaniem, więc opinie nie zostają pod dalszą stroną.
export function Nachodzenie({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const spod = el?.querySelector<HTMLElement>(":scope > #o-firmie");
    const wierzch = el?.querySelector<HTMLElement>(":scope > #realizacje");
    if (!el || !spod || !wierzch) return;
    const html = document.documentElement;
    const mq = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );

    const wylacz = () => {
      el.removeAttribute("data-nachodzenie");
      html.removeAttribute("data-nachodzenie");
      html.removeAttribute("data-tlo-ciemne");
      spod.style.cssText = "";
    };

    let klatka = 0;
    let teraz = Number.NaN;
    const licz = () => {
      klatka = 0;
      // Obwódka nagłówka nad czarną sekcją (na każdej szerokości).
      const r = wierzch.getBoundingClientRect();
      html.toggleAttribute("data-tlo-ciemne", r.top < 80 && r.bottom > 80);
      if (!mq.matches) {
        el.removeAttribute("data-nachodzenie");
        spod.style.cssText = "";
        return;
      }
      el.setAttribute("data-nachodzenie", "");
      html.setAttribute("data-nachodzenie", "");
      const h = window.innerHeight;
      // Opinie przyklejają się dołem do dołu ekranu.
      spod.style.setProperty(
        "--n-gora",
        `${Math.min(0, h - spod.offsetHeight)}px`,
      );
      const gora = wierzch.getBoundingClientRect().top;
      // Cel: 0, dopóki Realizacje zajmują mniej niż 20% ekranu; 1, gdy ich góra dojdzie do 30%
      // ekranu. Opinie nie maleją, tylko równo
      // ciemnieją do pełnej czerni. Wartość goni cel z lekką bezwładnością, więc jedno
      // przewinięcie kółkiem nie daje skoku.
      const cel = Math.min(1, Math.max(0, (h * 0.8 - gora) / (h * 0.5)));
      teraz = Number.isNaN(teraz) ? cel : teraz + (cel - teraz) * 0.12;
      if (Math.abs(cel - teraz) < 0.002) teraz = cel;
      else klatka = requestAnimationFrame(licz);
      const p = teraz * teraz * (3 - 2 * teraz);
      spod.style.setProperty("--n-ciemno", p.toFixed(3));
      spod.style.visibility = teraz >= 1 ? "hidden" : "";
    };
    const naPrzewijanie = () => {
      if (!klatka) klatka = requestAnimationFrame(licz);
    };
    const obserwator = new ResizeObserver(naPrzewijanie);
    obserwator.observe(spod);
    licz();
    window.addEventListener("scroll", naPrzewijanie, { passive: true });
    window.addEventListener("resize", naPrzewijanie);
    mq.addEventListener("change", naPrzewijanie);
    return () => {
      cancelAnimationFrame(klatka);
      obserwator.disconnect();
      window.removeEventListener("scroll", naPrzewijanie);
      window.removeEventListener("resize", naPrzewijanie);
      mq.removeEventListener("change", naPrzewijanie);
      wylacz();
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
