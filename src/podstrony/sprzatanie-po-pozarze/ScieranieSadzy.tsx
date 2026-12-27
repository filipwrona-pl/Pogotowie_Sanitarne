"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styl from "./style.module.css";

type Punkt = [number, number];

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

// Gąbka raz ściera sadzę z rysunku. `children` to rysunek, znaczniki miejsc [data-miejsce] i gąbka [data-gabka].
export function ScieranieSadzy({ children }: { children: ReactNode }) {
  const ramka = useRef<HTMLDivElement>(null);
  const plotno = useRef<HTMLCanvasElement>(null);
  const klatka = useRef(0);
  const [czysto, setCzysto] = useState(false);

  const gabka = () => ramka.current!.querySelector<HTMLElement>("[data-gabka]")!;
  const znaczniki = () => [...ramka.current!.querySelectorAll<HTMLElement>("[data-miejsce]")];

  function zabrudz() {
    const c = plotno.current!;
    cancelAnimationFrame(klatka.current);
    const skala = Math.min(window.devicePixelRatio || 1, 2);
    c.width = Math.round(c.clientWidth * skala);
    c.height = Math.round(c.clientHeight * skala);
    nalozSadze(c.getContext("2d")!, c.width, c.height);
    gabka().style.opacity = "0";
    znaczniki().forEach((z) => z.removeAttribute("data-odkryte"));
    setCzysto(false);
  }

  function sprzataj() {
    zabrudz();
    const c = plotno.current!;
    const g = c.getContext("2d")!;
    const el = ramka.current!;
    const slad = zrobGabke(Math.round(c.height * 0.42), Math.round((c.height / PASY) * 2.1));
    const miejsca = znaczniki().map((z) => ({ z, x: z.offsetLeft / el.clientWidth, y: z.offsetTop / el.clientHeight }));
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
      gabka().style.opacity = t < 1 ? "1" : "0";
      gabka().style.transform = `translate(${x * el.clientWidth}px, ${y * el.clientHeight}px) translate(-50%, -50%)`;
      for (const m of miejsca)
        if (y > m.y + 0.12 || (Math.abs(y - m.y) <= 0.12 && Math.abs(x - m.x) < 0.05)) m.z.setAttribute("data-odkryte", "");
      if (t < 1) klatka.current = requestAnimationFrame(krok);
      else setCzysto(true);
    };
    klatka.current = requestAnimationFrame(krok);
  }

  // Sadza schodzi sama, raz, gdy rysunek jest dobrze widoczny. Przy ograniczonym ruchu od razu widać czysty pokój.
  useEffect(() => {
    const el = ramka.current!;
    const spokojnie = bezRuchu();
    let czas = 0;
    let szer = 0;
    let ruszylo = false;
    const rozmiar = new ResizeObserver(() => {
      if (el.clientWidth === szer) return;
      szer = el.clientWidth;
      zabrudz();
      if (spokojnie || ruszylo) setCzysto(true);
      el.setAttribute("data-gotowe", "");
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const przelacz = () => {
    if (czysto && !bezRuchu()) sprzataj();
    else if (czysto) zabrudz();
    else {
      cancelAnimationFrame(klatka.current);
      gabka().style.opacity = "0";
      setCzysto(true);
    }
  };

  return (
    <>
      <div ref={ramka} className={styl.ramka} data-czysto={czysto || undefined}>
        {children}
        <canvas ref={plotno} aria-hidden="true" className={styl.sadza} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-4">
        <p className="text-na-czarnym">To rysunek, a&nbsp;nie zdjęcie z&nbsp;naszej realizacji.</p>
        <button type="button" onClick={przelacz} className={styl.przelacznik}>
          {czysto ? "Pokaż jeszcze raz" : "Pokaż po sprzątaniu"}
        </button>
      </div>
    </>
  );
}
