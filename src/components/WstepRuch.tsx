"use client";

import { useEffect } from "react";

// Ruch preloadera (Wstep.tsx). Ramka od początku ma kształt i kadr środkowego zdjęcia pasa,
// więc lot na miejsce to samo przesunięcie i skala (transform), bez skoków kadru.
// Kolejność: zdjęcia przeskakują, ramka rośnie, chwila oddechu, spokojny lot, w połowie lotu
// czarne tło zaczyna znikać i spada treść hero, a po wylądowaniu boczne zdjęcia rozsuwają się.
const LOT = 1050; // ms
const START_LOTU = 1300; // ms od pokazania ramki
const EASE_LOT = "cubic-bezier(.65,0,.2,1)"; // spokojny start, długie miękkie wyhamowanie
const EASE = "cubic-bezier(.22,1,.36,1)";
const PROMIEN = 12;

export function WstepRuch() {
  useEffect(() => {
    const html = document.documentElement;
    const tlo = document.getElementById("wstep");
    const ramka = document.getElementById("wstep-ramka");
    const scena = document.getElementById("wstep-scena");
    if (!html.hasAttribute("data-wstep") || !tlo || !ramka || !scena) return;
    try {
      sessionStorage.setItem("wstep", "1");
    } catch {}

    const timery: number[] = [];
    const animacje: Animation[] = [];
    let koniec = false;
    const po = (ms: number, f: () => void) =>
      timery.push(window.setTimeout(f, ms));
    const anim = (el: Element, k: Keyframe[], o: KeyframeAnimationOptions) => {
      const a = el.animate(k, { fill: "forwards", ...o });
      animacje.push(a);
      return a;
    };

    // Cel: środkowe miejsce pasa zdjęć (tylko komputer, strona na samej górze).
    const cel = [
      ...document.querySelectorAll<HTMLElement>("[data-cel-wstepu]"),
    ].find((e) => e.offsetParent !== null && e.dataset.celWstepu === "pas");
    const r = cel?.getBoundingClientRect();
    const leci = !!(
      cel &&
      r &&
      window.scrollY < 4 &&
      r.top < window.innerHeight - 120
    );

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let w: number, h: number;
    if (leci && cel && r) {
      w = r.width;
      h = r.height;
      // Kadr jak w pasie: całe pudło sceny pomniejszone od dołu, wycięte do ramki.
      const pudlo = cel.parentElement!.getBoundingClientRect();
      const s0 = Math.max(0.23, 300 / Math.max(300, pudlo.height));
      Object.assign(scena.style, {
        inset: "auto",
        width: `${pudlo.width}px`,
        height: `${pudlo.height}px`,
        left: `${w / 2 - pudlo.width / 2}px`,
        top: `${h - pudlo.height}px`,
        transformOrigin: "50% 100%",
        transform: `scale(${s0})`,
      });
    } else {
      w = Math.min(vw * 0.82, 400);
      h = w * 0.75;
    }
    ramka.style.width = `${w}px`;
    ramka.style.height = `${h}px`;

    // Środek wolnego miejsca pod nagłówkiem.
    const srodek = (k: number) => {
      const x = vw / 2 - (w * k) / 2;
      const y = 84 + (vh - 84) / 2 - (h * k) / 2;
      return `translate(${x}px, ${y}px) scale(${k})`;
    };
    // Duża ramka: na komputerze trochę większa niż miejsce w pasie, do którego
    // potem leci, ale nie wyższa niż ok. 55% wolnej wysokości ekranu.
    const k1 = leci ? Math.min(1.25, ((vh - 84) * 0.55) / h) : 1;
    const k0 = k1 * (leci ? 0.62 : 0.8);

    // Hero rusza (z własnymi opóźnieniami), boczne zdjęcia czekają na lądowanie ramki.
    const logo = document.getElementById("wstep-logo");
    // Logo z preloadera leci na swoje miejsce w nagłówku (ten sam rozmiar, więc tylko
    // przesunięcie). Wywołać przed pusc(), bo potem wyspa nagłówka wjeżdża z góry i pomiar
    // miejsca byłby przesunięty.
    const lecLogo = (ms: number) => {
      const cel = document.querySelector("[data-naglowek] a[href='/'] > span");
      if (!logo || !cel) return;
      const a = logo.getBoundingClientRect();
      const b = cel.getBoundingClientRect();
      anim(
        logo,
        [
          { transform: "translate(-50%, 0)" },
          {
            transform: `translate(calc(-50% + ${b.left - a.left}px), ${b.top - a.top}px)`,
          },
        ],
        { duration: ms, easing: EASE_LOT },
      );
    };
    const odslonDocelowe = () => html.removeAttribute("data-wstep-trwa");
    const pusc = (opoznienieBokow: number) => {
      document.querySelectorAll<HTMLElement>("main [data-bok]").forEach((b) => {
        const baza = parseFloat(b.dataset.bok || "0");
        b.style.setProperty("--dl", `${opoznienieBokow + baza}ms`);
      });
      // Tło zostaje w układzie także po zdjęciu atrybutów, aż ukryje je zamknij().
      tlo.style.display = "block";
      html.setAttribute("data-wstep-trwa", "");
      html.setAttribute("data-wstep-byl", "");
      html.removeAttribute("data-wstep");
    };
    const zamknij = () => {
      tlo.style.display = "none";
      odslonDocelowe();
      odepnij();
    };
    // Logo nagłówka i środkowe zdjęcie zastępują logo i ramkę, które leżą dokładnie na nich.
    const wyladuj = () => {
      if (koniec) return;
      koniec = true;
      odslonDocelowe();
      po(640, zamknij);
    };

    // 1) Ramka pojawia się i powoli rośnie, w środku przeskakują zdjęcia.
    tlo.classList.add("gra");
    anim(
      ramka,
      [
        {
          opacity: 0,
          transform: srodek(k0 * 0.92),
          borderRadius: `${PROMIEN / (k0 * 0.92)}px`,
        },
        {
          opacity: 1,
          transform: srodek(k0),
          borderRadius: `${PROMIEN / k0}px`,
          offset: 0.22,
        },
        {
          opacity: 1,
          transform: srodek(k1),
          borderRadius: `${PROMIEN / k1}px`,
        },
      ],
      { duration: START_LOTU, easing: "cubic-bezier(.33,0,.2,1)" },
    );

    // 2) Lot na miejsce w pasie albo (telefon) miękkie zniknięcie.
    po(START_LOTU, () => {
      if (koniec) return;
      if (leci && r) {
        anim(
          ramka,
          [
            {
              opacity: 1,
              transform: srodek(k1),
              borderRadius: `${PROMIEN / k1}px`,
            },
            {
              opacity: 1,
              transform: `translate(${r.left}px, ${r.top}px) scale(1)`,
              borderRadius: `${PROMIEN}px`,
            },
          ],
          { duration: LOT, easing: EASE_LOT },
        );
        lecLogo(LOT);
        po(LOT * 0.3, () => {
          if (koniec) return;
          anim(
            tlo,
            [
              { backgroundColor: "rgb(13 16 14)" },
              { backgroundColor: "rgb(13 16 14 / 0)" },
            ],
            {
              duration: 760,
              easing: "cubic-bezier(.4,0,.2,1)",
            },
          );
          pusc(LOT * 0.7 - 120);
        });
        po(LOT + 20, wyladuj);
      } else {
        lecLogo(900);
        pusc(0);
        anim(
          ramka,
          [{ opacity: 1 }, { opacity: 0, transform: srodek(k1 * 1.04) }],
          {
            duration: 560,
            easing: EASE,
          },
        );
        anim(
          tlo,
          [
            { backgroundColor: "rgb(13 16 14)" },
            { backgroundColor: "rgb(13 16 14 / 0)" },
          ],
          { duration: 700, easing: EASE },
        );
        po(920, wyladuj);
      }
    });

    // Każda interakcja kończy preloader od razu (miękkie wygaszenie całości).
    const przerwij = () => {
      if (koniec) return;
      if (
        html.hasAttribute("data-wstep-byl") &&
        !html.hasAttribute("data-wstep-trwa")
      )
        return;
      koniec = true;
      timery.forEach(clearTimeout);
      if (!html.hasAttribute("data-wstep-byl")) pusc(0);
      html.removeAttribute("data-wstep-trwa");
      animacje.forEach((a) => a.pause());
      tlo
        .animate([{ opacity: getComputedStyle(tlo).opacity }, { opacity: 0 }], {
          duration: 240,
          fill: "forwards",
        })
        .finished.then(zamknij);
    };
    const zdarzenia = [
      "wheel",
      "touchstart",
      "keydown",
      "pointerdown",
    ] as const;
    zdarzenia.forEach((z) =>
      window.addEventListener(z, przerwij, { passive: true }),
    );
    function odepnij() {
      zdarzenia.forEach((z) => window.removeEventListener(z, przerwij));
    }
    return () => {
      timery.forEach(clearTimeout);
      odepnij();
    };
  }, []);

  return null;
}
