import type { CSSProperties, ReactNode } from "react";
import Image from "@/components/Zdjecie";
import { Wejscie } from "@/components/klient/Wejscie";
import { Wybor } from "@/components/klient/Wybor";
import { OBRAZ, x, y } from "@/lib/planMapy";
import { bezSierot } from "@/lib/tekst";
import { naStart } from "@/lib/wybor";
import teren from "@/zdjecia/mapa-teren.webp";
import { bazy, orientacja, type Miejsce } from "./miejsca";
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

const wybor = naStart("0");
const przycisk = (i: number) => ({
  type: "button" as const,
  ...wybor.opcja(`${i}`),
  "aria-controls": "opinia-z-mapy",
  "data-najechanie": "",
});

// Pierwszy ekran: z najbliższej bazy biegną łuki do miast, z których są opinie. Wybrane miasto pokazuje opinię i odległość.
export function MapaOpinii({
  miejsca,
  children,
  zrodlo,
}: {
  miejsca: Miejsce[];
  children: ReactNode;
  zrodlo: ReactNode;
}) {
  const slupek = miejsca.map((m, i) => ({ m, i })).filter(({ m }) => m.podpis === "lista").reverse();

  return (
    <Wybor start="0" className="relative isolate overflow-clip rounded-2xl bg-zielony-ciemny text-white [--obwodka:#fff]">
      <div className="wrap relative lg:min-h-[600px]">
        <div className="relative z-10 pt-4 sm:pt-10 lg:w-[44%] lg:pt-7 lg:pb-6 xl:w-[46%]">{children}</div>

        {/* Na telefonie mapa leży pod pierwszym ekranem: łuki czekają, aż się pojawi. */}
        <Wejscie start={0.6} dol={35} className={s.ramka}>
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
                placeholder="blur"
                quality={85}
                sizes="(min-width: 1280px) 1160px, (min-width: 1024px) 890px, (min-width: 640px) 960px, 640px"
                className="max-w-none"
              />
            </div>

            {orientacja.map((m) => (
              <span
                key={m.nazwa}
                aria-hidden="true"
                className="absolute size-0 text-[14px] text-na-zielonym max-sm:hidden"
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
                  {...wybor.dla(`${i}`)}
                  className={s.odnosnik}
                />
              ))}
              {miejsca.map((m, i) => (
                <path
                  key={m.nazwa}
                  d={m.luk}
                  {...wybor.dla(`${i}`)}
                  className={`${s.luk} ${m.km > 100 ? s.daleki : ""}`}
                />
              ))}
            </svg>

            {bazy.map((b) => (
              <span key={b.nazwa} aria-hidden="true" className="absolute size-0" style={poz(b)}>
                <span className="absolute -top-1.5 -left-1.5 size-3 rounded-full bg-white" />
                <span className="absolute right-3 bottom-1 text-[16px] font-semibold max-lg:bottom-0 sm:text-[18px]">{b.nazwa}</span>
              </span>
            ))}

            {miejsca.map((m, i) => (
              <span
                key={m.nazwa}
                aria-hidden="true"
                {...wybor.dla(`${i}`)}
                className={`${s.kropka} ${m.km > 100 ? s.kropkaDaleka : ""}`}
                style={poz(m)}
              />
            ))}

            {/* Nazwy na mapie: od 1024 px przyciski, niżej same podpisy, bo wybiera się z listy pod mapą. */}
            {miejsca.map((m, i) => {
              if (m.podpis === "lista") return null;
              const klasy = `${s.nazwa} ${m.podpis === "pod" ? s.pod : s.prawo}`;
              return (
                <span key={m.nazwa} className="absolute size-0" style={poz(m)}>
                  <button {...przycisk(i)} className={`${klasy} ${s.odKomputera}`}>
                    <span>{m.nazwa}</span>
                  </button>
                  <span aria-hidden="true" {...wybor.dla(`${i}`)} className={`${klasy} ${s.doTabletu}`}>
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
                <button {...przycisk(i)} className={`${s.nazwa} ${s.wSlupku}`}>
                  <span>{m.nazwa}</span>
                </button>
              </span>
            ))}
          </div>
        </Wejscie>
      </div>

      <div className="wrap relative z-10 pb-8 lg:pb-10">
        <ul aria-label="Miasta, z których są opinie" className="grid grid-cols-[1.2fr_1fr] gap-x-4 sm:grid-cols-2 lg:hidden">
          {miejsca.map((m, i) => (
            <li key={m.nazwa} className={`border-t border-white/20 ${m.km > 100 ? "col-span-2" : ""}`}>
              <button
                {...przycisk(i)}
                className="group flex min-h-12 w-full items-center justify-between gap-2 text-left text-[16px] leading-tight text-na-zielonym aria-pressed:font-semibold aria-pressed:text-white"
              >
                <span className="decoration-2 underline-offset-4 group-aria-pressed:underline">{m.nazwa}</span>
                <span className="liczby shrink-0">
                  {m.km} km{m.km > 100 && ` ${m.skad}`}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <h2 className="sr-only">Opinie klientów z różnych miast</h2>
        <div id="opinia-z-mapy" aria-live="polite" className="grid border-t border-white/20 pt-6 lg:pt-8">
          {miejsca.map((m, i) => (
            <figure key={m.nazwa} {...wybor.dla(`${i}`)} className={s.opinia}>
              <p>
                <span className={s.kilometry}>
                  <span className="liczby">{m.km}</span> km
                </span>
                <span className="mt-1 block text-na-zielonym sm:mt-2">{m.skad} w&nbsp;linii prostej, w&nbsp;przybliżeniu</span>
              </p>
              <div>
                <blockquote
                  className={`font-(family-name:--font-display) leading-[1.18] font-bold tracking-[-0.01em] ${wielkosc(m.opinia.tresc)}`}
                >
                  <p>„{bezSierot(m.opinia.tresc)}”</p>
                </blockquote>
                <figcaption className="mt-4 text-[16px] text-na-zielonym sm:text-[18px]">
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
    </Wybor>
  );
}
