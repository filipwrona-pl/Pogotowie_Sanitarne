"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { bezSierot } from "@/lib/tekst";
import styl from "./style.module.css";

type Punkt = [number, number];
type Miejsce = { id: string; nazwa: string; opis: string; etykieta: string; szeroki: Punkt; waski: Punkt };

// Położenie w ułamkach szerokości i wysokości rysunku.
const MIEJSCA: Miejsce[] = [
  {
    id: "gora",
    nazwa: "Na górze ściany",
    opis: "Gorący dym idzie do sufitu, więc pod nim sadzy jest zwykle najwięcej.",
    etykieta: "góra ściany",
    szeroki: [0.434, 0.14],
    waski: [0.2, 0.125],
  },
  {
    id: "kratka",
    nazwa: "W kratce wentylacyjnej",
    opis: "Sadza zostaje na żeberkach i w środku. Potem stamtąd wraca zapach.",
    etykieta: "kratka",
    szeroki: [0.66, 0.165],
    waski: [0.818, 0.158],
  },
  {
    id: "szafka",
    nazwa: "Za meblami",
    opis: "Dym wchodzi w każdą szparę. Odsuwamy szafki i czyścimy ścianę za nimi.",
    etykieta: "za szafką",
    szeroki: [0.868, 0.6],
    waski: [0.585, 0.605],
  },
];

const CZAS = 2200;
const PASY = 5;

// Miękki ślad gąbki: pełny w środku, z łagodnym brzegiem.
function zrobGabke(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.scale(w / 2, h / 2);
  const slad = g.createRadialGradient(1, 1, 0.35, 1, 1, 1);
  slad.addColorStop(0, "rgb(0 0 0 / 0.55)");
  slad.addColorStop(1, "rgb(0 0 0 / 0)");
  g.fillStyle = slad;
  g.fillRect(0, 0, 2, 2);
  return c;
}

// Droga gąbki: poziome pasy od sufitu do podłogi, raz w prawo, raz w lewo.
function tor(t: number): Punkt {
  const p = Math.min(t, 0.9999) * PASY;
  const pas = Math.floor(p);
  const wPasie = p - pas;
  const x = pas % 2 ? 1 - wPasie : wPasie;
  return [0.02 + x * 0.96, (pas + 0.35 + wPasie * 0.3) / PASY];
}

function zrobZiarno() {
  const c = document.createElement("canvas");
  c.width = c.height = 160;
  const g = c.getContext("2d")!;
  const obraz = g.createImageData(160, 160);
  for (let i = 0; i < obraz.data.length; i += 4) {
    const jasne = Math.random() > 0.5;
    obraz.data[i] = obraz.data[i + 1] = obraz.data[i + 2] = jasne ? 150 : 0;
    obraz.data[i + 3] = Math.random() * (jasne ? 12 : 48);
  }
  g.putImageData(obraz, 0, 0);
  return c;
}

function nalozSadze(g: CanvasRenderingContext2D, w: number, h: number) {
  g.globalCompositeOperation = "source-over";
  g.clearRect(0, 0, w, h);
  const kolor = g.createLinearGradient(0, 0, 0, h);
  kolor.addColorStop(0, "rgb(18 21 19 / 0.975)");
  kolor.addColorStop(0.45, "rgb(22 25 23 / 0.93)");
  kolor.addColorStop(1, "rgb(28 31 29 / 0.88)");
  g.fillStyle = kolor;
  g.fillRect(0, 0, w, h);
  // osad kładzie się nierówno: ciemniejsze plamy, najgęściej pod sufitem
  for (let i = 0; i < 34; i++) {
    const x = Math.random() * w;
    const y = Math.random() ** 2 * h;
    const r = h * (0.12 + Math.random() * 0.3);
    const plama = g.createRadialGradient(x, y, 0, x, y, r);
    plama.addColorStop(0, "rgb(8 10 9 / 0.3)");
    plama.addColorStop(1, "rgb(8 10 9 / 0)");
    g.fillStyle = plama;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  g.fillStyle = g.createPattern(zrobZiarno(), "repeat")!;
  g.fillRect(0, 0, w, h);
}

const bezRuchu = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function PokojWSadzy({ pokoj }: { pokoj: ReactNode }) {
  const ramka = useRef<HTMLDivElement>(null);
  const plotno = useRef<HTMLCanvasElement>(null);
  const gabka = useRef<HTMLDivElement>(null);
  const klatka = useRef(0);
  const [gotowe, setGotowe] = useState(false);
  const [czysto, setCzysto] = useState(false);
  const [odkryte, setOdkryte] = useState<string[]>([]);

  const zabrudz = useCallback(() => {
    const c = plotno.current;
    const g = c?.getContext("2d");
    if (!c || !g) return;
    cancelAnimationFrame(klatka.current);
    const skala = Math.min(window.devicePixelRatio || 1, 2);
    c.width = Math.round(c.clientWidth * skala);
    c.height = Math.round(c.clientHeight * skala);
    nalozSadze(g, c.width, c.height);
    if (gabka.current) gabka.current.style.opacity = "0";
    setOdkryte([]);
    setCzysto(false);
  }, []);

  const sprzataj = useCallback(() => {
    zabrudz();
    const c = plotno.current;
    const g = c?.getContext("2d");
    const el = ramka.current;
    if (!c || !g || !el) return;
    const slad = zrobGabke(Math.round(c.height * 0.42), Math.round((c.height / PASY) * 2.1));
    const waski = el.clientWidth < 600;
    let start: number | undefined;
    let zrobione = 0;
    const krok = (teraz: number) => {
      start ??= teraz;
      const t = Math.min(1, (teraz - start) / CZAS);
      g.globalCompositeOperation = "destination-out";
      for (; zrobione <= t; zrobione += 1 / 400) {
        const [x, y] = tor(zrobione);
        g.drawImage(slad, x * c.width - slad.width / 2, y * c.height - slad.height / 2);
      }
      const [x, y] = tor(t);
      if (gabka.current) {
        gabka.current.style.opacity = t < 1 ? "1" : "0";
        gabka.current.style.transform = `translate(${x * el.clientWidth}px, ${y * el.clientHeight}px) translate(-50%, -50%)`;
      }
      const starte = MIEJSCA.filter((m) => {
        const [mx, my] = waski ? m.waski : m.szeroki;
        return y > my + 0.12 || (Math.abs(y - my) <= 0.12 && Math.abs(x - mx) < 0.05);
      }).map((m) => m.id);
      setOdkryte((o) => (starte.every((id) => o.includes(id)) ? o : [...new Set([...o, ...starte])]));
      if (t < 1) klatka.current = requestAnimationFrame(krok);
      else setCzysto(true);
    };
    klatka.current = requestAnimationFrame(krok);
  }, [zabrudz]);

  // Sadza schodzi sama, raz, gdy rysunek jest dobrze widoczny. Przy ograniczonym ruchu od razu widać czysty pokój.
  useEffect(() => {
    const el = ramka.current;
    if (!el) return;
    const spokojnie = bezRuchu();
    let czas = 0;
    let szer = 0;
    let ruszylo = false;
    const rozmiar = new ResizeObserver(() => {
      if (el.clientWidth === szer) return;
      szer = el.clientWidth;
      zabrudz();
      if (spokojnie || ruszylo) setCzysto(true);
      setGotowe(true);
    });
    rozmiar.observe(el);
    const widok = new IntersectionObserver(
      ([w]) => {
        clearTimeout(czas);
        if (!w.isIntersecting || spokojnie) return;
        czas = window.setTimeout(() => {
          ruszylo = true;
          widok.disconnect();
          sprzataj();
        }, 300);
      },
      { threshold: 0.45 },
    );
    widok.observe(el);
    return () => {
      rozmiar.disconnect();
      widok.disconnect();
      clearTimeout(czas);
      cancelAnimationFrame(klatka.current);
    };
  }, [zabrudz, sprzataj]);

  const przelacz = () => {
    if (czysto && !bezRuchu()) sprzataj();
    else if (czysto) zabrudz();
    else {
      cancelAnimationFrame(klatka.current);
      if (gabka.current) gabka.current.style.opacity = "0";
      setCzysto(true);
    }
  };

  return (
    <>
      <div className="wrap">
        <div ref={ramka} className={styl.ramka} data-gotowe={gotowe || undefined} data-czysto={czysto || undefined}>
          <div role="img" aria-label="Rysunek pokoju z oknem, stołem, lampą i szafką">
            {pokoj}
          </div>
          {MIEJSCA.map((m) => (
            <span
              key={m.id}
              aria-hidden="true"
              className={styl.znacznik}
              data-odkryte={odkryte.includes(m.id) || czysto || undefined}
              style={
                {
                  "--xs": `${m.waski[0] * 100}%`,
                  "--ys": `${m.waski[1] * 100}%`,
                  "--x": `${m.szeroki[0] * 100}%`,
                  "--y": `${m.szeroki[1] * 100}%`,
                } as CSSProperties
              }
            >
              <span className={styl.etykieta}>{m.etykieta}</span>
            </span>
          ))}
          <canvas ref={plotno} aria-hidden="true" className={styl.sadza} />
          <div ref={gabka} aria-hidden="true" className={styl.gabka}>
            <svg viewBox="0 0 76 50" fill="none">
              <rect x="1.5" y="1.5" width="73" height="47" rx="11" fill="#e6f3ea" stroke="#004d20" strokeWidth="2" />
              <path d="M17 16h.1M31 12h.1M46 18h.1M60 13h.1M23 29h.1M38 32h.1M54 30h.1M64 38h.1M14 38h.1M46 40h.1" stroke="#00872f" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-4">
          <p className="text-na-czarnym">To rysunek, a&nbsp;nie zdjęcie z&nbsp;naszej realizacji.</p>
          <button type="button" onClick={przelacz} className={styl.przelacznik}>
            {czysto ? "Pokaż jeszcze raz" : "Pokaż po sprzątaniu"}
          </button>
        </div>
      </div>

      <div className="wrap grid gap-x-16 gap-y-6 pt-10 pb-10 sm:pb-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-16 lg:pb-20">
        <h2 id="miejsca-h2" className="naglowek-sekcji">
          Gdzie chowa się sadza
        </h2>
        <ul className="divide-y divide-linia-czarna">
          {MIEJSCA.map((m) => (
            <li key={m.id} className="py-5 first:pt-0 last:pb-0 lg:first:pt-2">
              <h3 className="text-[22px] leading-tight">{bezSierot(m.nazwa)}</h3>
              <p className="mt-1.5 max-w-[560px] text-lg text-na-czarnym">{bezSierot(m.opis)}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
