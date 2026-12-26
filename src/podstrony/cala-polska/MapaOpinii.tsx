"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { bezSierot } from "@/lib/tekst";
import teren from "@/zdjecia/mapa-teren.webp";
import { GLIWICE, OBRAZ, orientacja, x, y, type Miejsce } from "./miejsca";
import s from "./style.module.css";

const poz = (m: { szer: number; dl: number }): CSSProperties => ({ left: `${x(m.dl)}%`, top: `${y(m.szer)}%` });

// Słupek nazw miast sprzed samych Gliwic: prawa krawędź i wysokość pierwszego wiersza w jednostkach planu.
const SLUPEK = { x: 20, y: 78.5, krok: 7.1 };

const wielkosc = (tresc: string) =>
  tresc.length < 60
    ? "text-[28px] sm:text-[36px] xl:text-[44px]"
    : tresc.length < 130
      ? "text-[22px] sm:text-[28px] xl:text-[36px]"
      : "text-[18px] sm:text-[22px] lg:text-[28px]";

// Pierwszy ekran: z Gliwic biegną łuki do miast, z których są opinie. Wybrane miasto pokazuje opinię i odległość.
export function MapaOpinii({
  miejsca,
  children,
  zrodlo,
}: {
  miejsca: Miejsce[];
  children: ReactNode;
  zrodlo: ReactNode;
}) {
  const [wybrane, setWybrane] = useState(0);
  const mapa = useRef<HTMLDivElement>(null);

  // Na telefonie mapa leży pod pierwszym ekranem: łuki czekają, aż się pojawi.
  useEffect(() => {
    const el = mapa.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.6) return;
    el.dataset.luki = "czeka";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        el.dataset.luki = "graj";
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.luki;
    };
  }, []);

  const przycisk = (i: number) => ({
    type: "button" as const,
    "aria-pressed": i === wybrane,
    "aria-controls": "opinia-z-mapy",
    onClick: () => setWybrane(i),
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setWybrane(i),
  });
  const slupek = miejsca.map((m, i) => ({ m, i })).filter(({ m }) => m.podpis === "lista").reverse();

  return (
    <div className="relative isolate overflow-hidden rounded-2xl bg-zielony-ciemny text-white [--obwodka:#fff]">
      <div className="wrap relative lg:min-h-[600px]">
        <div className="relative z-10 pt-4 sm:pt-10 lg:w-[44%] lg:pt-7 lg:pb-6 xl:w-[46%]">{children}</div>

        <div ref={mapa} className={s.ramka}>
          <div className={s.plan}>
            <div
              className="absolute"
              style={{
                left: `${x(OBRAZ.zachod)}%`,
                top: `${y(OBRAZ.polnoc)}%`,
                width: `${x(OBRAZ.wschod) - x(OBRAZ.zachod)}%`,
                height: `${y(OBRAZ.poludnie) - y(OBRAZ.polnoc)}%`,
              }}
            >
              <Image
                src={teren}
                alt="Mapa Polski z zaznaczonymi miastami, z których pochodzą opinie"
                fill
                preload
                quality={85}
                sizes="(min-width: 1280px) 1160px, (min-width: 1024px) 890px, (min-width: 640px) 960px, 640px"
                className="max-w-none"
              />
            </div>

            {orientacja.map((m) => (
              <span
                key={m.nazwa}
                aria-hidden="true"
                className="absolute size-0 text-[14px] text-mieta-tekst max-sm:hidden"
                style={poz(m)}
              >
                <span className="absolute -top-[2px] -left-[2px] size-1 rounded-full bg-current" />
                <span className={`absolute top-0 -translate-y-1/2 whitespace-nowrap ${m.lewo ? "right-2" : "left-2"}`}>
                  {m.nazwa}
                </span>
              </span>
            ))}

            <svg viewBox="0 0 105 100" aria-hidden="true" className={s.luki} fill="none">
              {slupek.map(({ m, i }, w) => (
                <path
                  key={m.nazwa}
                  d={`M${SLUPEK.x * 1.05 + 1} ${SLUPEK.y + w * SLUPEK.krok}L${x(m.dl) * 1.05} ${y(m.szer)}`}
                  className={`${s.odnosnik} ${i === wybrane ? s.odnosnikWybrany : ""}`}
                />
              ))}
              {miejsca.map((m, i) => (
                <path
                  key={m.nazwa}
                  d={m.luk}
                  className={`${s.luk} ${m.km > 100 ? s.daleki : ""} ${i === wybrane ? s.lukWybrany : ""}`}
                />
              ))}
            </svg>

            <span aria-hidden="true" className="absolute size-0" style={poz(GLIWICE)}>
              <span className="absolute -top-1.5 -left-1.5 size-3 rounded-full bg-white" />
              <span className="absolute right-3 bottom-1 text-[18px] font-semibold max-lg:bottom-0">Gliwice</span>
            </span>

            {miejsca.map((m, i) => (
              <span
                key={m.nazwa}
                aria-hidden="true"
                className={`${s.kropka} ${m.km > 100 ? s.kropkaDaleka : ""} ${i === wybrane ? s.kropkaWybrana : ""}`}
                style={poz(m)}
              />
            ))}

            {/* Nazwy na mapie: od 1024 px przyciski, niżej same podpisy, bo wybiera się z listy pod mapą. */}
            {miejsca.map((m, i) => {
              if (m.podpis === "lista") return null;
              const klasy = `${s.nazwa} ${m.podpis === "pod" ? s.pod : s.prawo} ${i === wybrane ? s.nazwaWybrana : ""}`;
              return (
                <span key={m.nazwa} className="absolute size-0" style={poz(m)}>
                  <button {...przycisk(i)} className={`${klasy} ${s.odKomputera}`}>
                    <span>{m.nazwa}</span>
                  </button>
                  <span aria-hidden="true" className={`${klasy} ${s.doTabletu}`}>
                    <span>{m.nazwa.replace(" Trybunalski", "")}</span>
                  </span>
                </span>
              );
            })}
            {slupek.map(({ m, i }, w) => (
              <span
                key={m.nazwa}
                className="absolute size-0 max-lg:hidden"
                style={{ left: `${SLUPEK.x}%`, top: `${SLUPEK.y + w * SLUPEK.krok}%` }}
              >
                <button {...przycisk(i)} className={`${s.nazwa} ${s.wSlupku} ${i === wybrane ? s.nazwaWybrana : ""}`}>
                  <span>{m.nazwa}</span>
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap relative z-10 pb-8 lg:pb-10">
        <ul aria-label="Miasta, z których są opinie" className="grid grid-cols-[1.2fr_1fr] gap-x-4 sm:grid-cols-2 lg:hidden">
          {miejsca.map((m, i) => (
            <li key={m.nazwa} className={`border-t border-white/20 ${m.km > 100 ? "col-span-2" : ""}`}>
              <button
                {...przycisk(i)}
                className={`flex min-h-12 w-full items-center justify-between gap-2 text-left text-[16px] leading-tight ${
                  i === wybrane ? "font-semibold text-white" : "text-mieta-tekst"
                }`}
              >
                <span className={i === wybrane ? "underline decoration-2 underline-offset-4" : ""}>
                  {m.nazwa}
                </span>
                <span className="liczby shrink-0">{m.km} km</span>
              </button>
            </li>
          ))}
        </ul>

        <h2 className="sr-only">Opinie klientów z różnych miast</h2>
        <div id="opinia-z-mapy" aria-live="polite" className="grid border-t border-white/20 pt-6 lg:pt-8">
          {miejsca.map((m, i) => (
            <figure key={m.nazwa} className={`${s.opinia} ${i === wybrane ? s.opiniaWybrana : ""}`}>
              <p>
                <span className={s.kilometry}>
                  <span className="liczby">{m.km}</span> km
                </span>
                <span className="mt-1 block text-mieta-tekst sm:mt-2">od Gliwic w&nbsp;linii prostej, w&nbsp;przybliżeniu</span>
              </p>
              <div>
                <blockquote
                  className={`font-(family-name:--font-display) leading-[1.18] font-bold tracking-[-0.01em] ${wielkosc(m.opinia.tresc)}`}
                >
                  <p>„{bezSierot(m.opinia.tresc)}”</p>
                </blockquote>
                <figcaption className="mt-4 text-[16px] text-mieta-tekst sm:text-[18px]">
                  <span className="font-semibold text-white">
                    {m.opinia.autor}, {m.nazwa}
                  </span>
                  <br />
                  {m.opinia.usluga}, {m.opinia.data}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
        {zrodlo}
      </div>
    </div>
  );
}
