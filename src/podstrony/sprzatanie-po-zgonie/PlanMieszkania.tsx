"use client";

import { useEffect, useRef, useState } from "react";
import { bezSierot } from "@/lib/tekst";
import s from "./style.module.css";

const STANY = [
  {
    nazwa: "Kilka godzin",
    zakres: "Zwykle jedno miejsce, najczęściej łóżko",
    opis: "Zabieramy zabrudzoną pościel i materac, sprzątamy i dezynfekujemy to, co było obok. Jeśli nic się nie zabrudziło, często wystarczy zwykłe sprzątanie i nie musisz nas wzywać.",
    telefon: "w którym pokoju to się stało i czy coś zostało zabrudzone.",
  },
  {
    nazwa: "Kilka dni",
    zakres: "Zwykle cały pokój",
    opis: "Zapach czuć już w przedpokoju, a materac i podłoga mogą być zniszczone. Wynosimy to, czego nie da się doczyścić, dezynfekujemy pokój i usuwamy zapach.",
    telefon: "jak duży jest pokój, jaka jest w nim podłoga i czy było ciepło. W cieple wszystko dzieje się szybciej.",
  },
  {
    nazwa: "Dłużej",
    zakres: "Zwykle kilka pomieszczeń",
    opis: "Zapach wchodzi w tapety, zasłony i meble w całym mieszkaniu. Często trzeba zdjąć część podłogi, zdezynfekować więcej niż jeden pokój i wywieźć część wyposażenia.",
    telefon: "ile jest pokojów, które to piętro, czy jest winda i czy zapach czuć na klatce schodowej.",
  },
];

// Etykiety pokojów w procentach planu 720 × 520.
const POKOJE = [
  { nazwa: "Kuchnia", x: 170, y: 118 },
  { nazwa: "Łazienka", x: 415, y: 100 },
  { nazwa: "Przedpokój", x: 415, y: 408 },
  { nazwa: "Pokój", x: 246, y: 408 },
  { nazwa: "Drugi pokój", x: 605, y: 408 },
];

export function PlanMieszkania() {
  const [stan, setStan] = useState(1);
  const plan = useRef<HTMLDivElement>(null);

  // Zaznaczenie raz rozchodzi się od łóżka, gdy plan wchodzi na ekran.
  useEffect(() => {
    const el = plan.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.czeka = "";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        delete el.dataset.czeka;
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.czeka;
    };
  }, []);

  return (
    <div data-bez-pojaw className={s.planUklad}>
      <div role="group" aria-labelledby="plan-h2" className={s.stany}>
        {STANY.map((x, i) => (
          <button key={x.nazwa} type="button" aria-pressed={i === stan} onClick={() => setStan(i)} className={s.stan}>
            {x.nazwa}
          </button>
        ))}
      </div>

      <div className={s.planKolumna}>
        <div
          ref={plan}
          data-stan={stan}
          role="img"
          aria-label={`Plan mieszkania z góry. ${STANY[stan].nazwa} od śmierci: ${STANY[stan].zakres.toLowerCase()}.`}
          className={s.plan}
        >
          <div className={s.zapach} />
          <div className={s.dezynfekcja} />
          <svg viewBox="0 0 720 520" fill="none" aria-hidden="true">
            {/* Sprzęty */}
            <g className={s.sprzety}>
              <path d="M30 318H176V492H30ZM30 366H176M42 328H98V356H42ZM108 328H164V356H108Z" />
              <path d="M190 320H226V356H190Z" />
              <path d="M178 222H318V262H178ZM248 222V262" />
              <path d="M22 22H318V66H22ZM232 22V66" />
              <path d="M52 32H104V56H52ZM78 38V32" />
              <circle cx="258" cy="36" r="7" />
              <circle cx="288" cy="36" r="7" />
              <circle cx="258" cy="54" r="5" />
              <circle cx="288" cy="54" r="5" />
              <path d="M58 142H124V188H58ZM36 152H50V178H36ZM132 152H146V178H132Z" />
              <path d="M342 22H488V70H342Z" />
              <rect x="350" y="29" width="130" height="34" rx="15" />
              <path d="M344 200H372V286H344ZM344 243H372" />
              <path d="M640 110H698V300H640ZM682 110V300M640 173H682M640 237H682" />
              <path d="M562 160H608V250H562Z" />
              <path d="M512 22H640V46H512Z" />
            </g>
            {/* Ściany zewnętrzne z miejscem na drzwi wejściowe */}
            <path
              className={s.sciany}
              strokeWidth="9"
              d="M452 510H710V10H10V510H378"
            />
            {/* Ściany wewnętrzne z miejscami na drzwi */}
            <path
              className={s.sciany}
              strokeWidth="6"
              d="M10 210H330V202M330 142V10M330 210V292M330 358V510M330 130H384M446 130H500M500 10V242M500 308V510"
            />
            {/* Skrzydła drzwi i łuk otwarcia */}
            <g className={s.drzwiPlan}>
              <path d="M378 510V436M378 436A74 74 0 0 1 452 510" />
              <path d="M330 142H270M270 142A60 60 0 0 0 330 202" />
              <path d="M330 292H264M264 292A66 66 0 0 0 330 358" />
              <path d="M446 130V192M446 192A62 62 0 0 1 384 130" />
              <path d="M500 308H566M566 308A66 66 0 0 0 500 242" />
            </g>
            {/* Okna */}
            <g className={s.okna}>
              <path d="M10 372V452M120 10H220M710 160V270M560 510H650" strokeWidth="9" />
              <path d="M10 372V452M120 10H220M710 160V270M560 510H650" strokeWidth="1.6" />
            </g>
          </svg>
          {POKOJE.map((p) => (
            <span
              key={p.nazwa}
              aria-hidden="true"
              className={s.pokoj}
              style={{ left: `${(p.x / 7.2).toFixed(2)}%`, top: `${(p.y / 5.2).toFixed(2)}%` }}
            >
              {p.nazwa}
            </span>
          ))}
        </div>
        <ul className={s.legenda}>
          <li>
            <span aria-hidden="true" className={s.probkaPelna} />
            sprzątanie i dezynfekcja
          </li>
          <li>
            <span aria-hidden="true" className={s.probkaKreski} />
            zapach
          </li>
        </ul>
      </div>

      <div className={s.opisy} aria-live="polite">
        {STANY.map((x, i) => (
          <div key={x.nazwa} data-widoczny={i === stan} className={s.opis}>
            <h3 className="text-[22px] leading-tight">{bezSierot(x.zakres)}</h3>
            <p className="mt-3 text-lg text-tekst-2">{bezSierot(x.opis)}</p>
            <p className="mt-4 text-lg">
              <strong className="font-semibold">Przez telefon powiedz,</strong> {bezSierot(x.telefon)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
