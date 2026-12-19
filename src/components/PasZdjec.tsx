"use client";

import { useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import pracownik from "@/zdjecia/hero-pracownik-korytarz.jpg";
import szkolenie from "@/zdjecia/hero-szkolenie.jpg";
import sprzet from "@/zdjecia/sprzet-na-zleceniu.jpg";
import siatka from "@/zdjecia/montaz-siatki-na-balkonie.jpg";
import pustostan from "@/zdjecia/pustostan-po.jpg";
import osuszacz from "@/zdjecia/osuszacz-w-piwnicy.jpg";
import ladowisko from "@/zdjecia/odsniezanie-ladowiska-po.jpg";
import worki from "@/zdjecia/worki-do-wywozu.jpg";
import pickup from "@/zdjecia/auto-firmowe-pickup.jpg";

// Pas zdjęć pod hero.
// 1) Raz po wczytaniu w środkowej ramce szybko przeskakuje kilka zdjęć (każde wjeżdża
//    od dolnego lewego rogu), kończąc na sprzęcie na zleceniu (zdjęcie 2048 px, ostre na całej szerokości). Reszta strony działa od początku.
// 2) Na komputerze przy przewijaniu środkowe zdjęcie rozrasta się na całą szerokość, a boczne
//    odjeżdżają na boki. Na telefonie, tablecie
//    i przy ograniczonym ruchu zdjęcia stoją.

type Zdjecie = { src: StaticImageData; alt: string };

const seria: Zdjecie[] = [
  {
    src: pustostan,
    alt: "Wysprzątany pokój w pustostanie po zakończonych pracach",
  },
  { src: osuszacz, alt: "Osuszacz powietrza pracujący w zalanej piwnicy" },
  {
    src: ladowisko,
    alt: "Odśnieżone lądowisko dla helikopterów na dachu budynku",
  },
  { src: worki, alt: "Worki z odpadami przygotowane do wywozu" },
  {
    src: sprzet,
    alt: "Sprzęt do sprzątania i dezynfekcji rozstawiony na zleceniu w budynku",
  },
];

const boczne: { z: Zdjecie; slot: number }[] = [
  {
    z: {
      src: pracownik,
      alt: "Pracownik z opryskiwaczem idzie korytarzem podczas dezynfekcji",
    },
    slot: 0,
  },
  {
    z: {
      src: szkolenie,
      alt: "Szkolenie z dezynfekcji: pracownik w kombinezonie obsługuje zamgławiacz",
    },
    slot: 1,
  },
  {
    z: {
      src: pickup,
      alt: "Oznakowany samochód terenowy Pogotowia Sanitarnego w hali",
    },
    slot: 3,
  },
  {
    z: { src: siatka, alt: "Montaż siatki przeciw ptakom na balkonie" },
    slot: 4,
  },
];

// Pięć miejsc w rzędzie: szerokość 23%, odstęp 1,2%; skrajne wystają poza ekran.
const SZER = 23;
const ODST = 1.2;
const lewo = (slot: number) => 50 - SZER / 2 + (slot - 2) * (SZER + ODST);

function Seria({ sizes }: { sizes: string }) {
  return (
    <>
      {seria.map((z, i) => (
        <div
          key={z.alt}
          className="absolute inset-0 animate-wjazd-rog"
          style={{ animationDelay: `${300 + i * 240}ms`, zIndex: i }}
          aria-hidden={i < seria.length - 1 ? true : undefined}
        >
          <Image
            src={z.src}
            alt={i === seria.length - 1 ? z.alt : ""}
            fill
            preload={i === seria.length - 1}
            loading="eager"
            quality={85}
            sizes={sizes}
            placeholder="blur"
            className="object-cover"
          />
        </div>
      ))}
    </>
  );
}

export function PasZdjec() {
  const sekcja = useRef<HTMLDivElement>(null);
  const pudlo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = sekcja.current;
    const b = pudlo.current;
    if (!s || !b) return;
    const ruch = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );
    let klatka = 0;
    let teraz = -1; // wygładzona wartość, dociąga do celu w każdej klatce

    const licz = () => {
      klatka = 0;
      if (!ruch.matches) {
        teraz = -1;
        s.style.setProperty("--p", "0");
        return;
      }
      // Skala, przy której całe zdjęcie mieści się w środkowej ramce na starcie.
      s.style.setProperty(
        "--s0",
        Math.max(SZER / 100, 300 / Math.max(300, b.offsetHeight)).toFixed(4),
      );
      const gora = parseFloat(getComputedStyle(b).top) || 0;
      const r = s.getBoundingClientRect();
      const droga = r.height - b.offsetHeight;
      const x = Math.min(1, Math.max(0, (gora - r.top) / Math.max(1, droga)));
      // Lekka bezwładność: obraz dociąga za przewijaniem zamiast skakać z kółkiem myszy.
      teraz = teraz < 0 ? x : teraz + (x - teraz) * 0.16;
      if (Math.abs(x - teraz) < 0.0005) teraz = x;
      else klatka = requestAnimationFrame(licz);
      // Miękki start i koniec (smoothstep).
      s.style.setProperty("--p", (teraz * teraz * (3 - 2 * teraz)).toFixed(4));
    };
    const naPrzewijanie = () => {
      if (!klatka) klatka = requestAnimationFrame(licz);
    };

    licz();
    window.addEventListener("scroll", naPrzewijanie, { passive: true });
    window.addEventListener("resize", naPrzewijanie);
    ruch.addEventListener("change", licz);
    return () => {
      cancelAnimationFrame(klatka);
      window.removeEventListener("scroll", naPrzewijanie);
      window.removeEventListener("resize", naPrzewijanie);
      ruch.removeEventListener("change", licz);
    };
  }, []);

  return (
    <>
      {/* Telefon i tablet: tylko środkowa ramka z szybką serią zdjęć. */}
      <div className="wrap mt-10 lg:hidden">
        <div
          data-cel-wstepu="telefon"
          className="relative aspect-[4/3] animate-opadanie-zdjecie overflow-hidden rounded-xl"
          style={{ animationDelay: "200ms" }}
        >
          <Seria sizes="100vw" />
        </div>
      </div>

      {/* Komputer: rząd pięciu zdjęć; przy przewijaniu środkowe rośnie na całą szerokość. */}
      <div
        ref={sekcja}
        className="pointer-events-none relative mt-[calc(-100svh+100px+300px+3rem)] hidden lg:block motion-safe:h-[calc(100svh-100px+75vh)]"
        style={{ "--p": 0 } as React.CSSProperties}
      >
        <div
          ref={pudlo}
          className="top-[92px] h-[calc(100svh-100px)] overflow-hidden px-4 motion-safe:sticky"
        >
          <div className="relative h-full">
            {boczne.map(({ z, slot }) => {
              const kierunek = slot < 2 ? -1 : 1;
              const daleko = slot === 0 || slot === 4 ? 1.6 : 1.15;
              return (
                <div
                  key={z.alt}
                  data-bok={Math.abs(slot - 2) === 2 ? 70 : 0}
                  className="pointer-events-auto absolute bottom-0 h-[300px] animate-opadanie-zdjecie overflow-hidden rounded-xl will-change-transform"
                  style={{
                    left: `${lewo(slot)}%`,
                    width: `${SZER}%`,
                    animationDelay: `${200 + Math.abs(slot - 2) * 90}ms`,
                    // Po preloaderze: start spod środkowego zdjęcia (globals.css, rozsun).
                    ["--od" as string]: `${((2 - slot) * (SZER + ODST) * 100) / SZER}%`,
                    translate: `calc(var(--p) * ${kierunek * daleko * 100}%) 0`,
                    opacity: `calc(1 - var(--p) * 1.4)`,
                  }}
                >
                  <Image
                    src={z.src}
                    alt={z.alt}
                    fill
                    sizes="25vw"
                    placeholder="blur"
                    className="object-cover"
                  />
                </div>
              );
            })}

            {/* Miejsce, w które ląduje ramka z preloadera (Wstep.tsx). */}
            <div
              data-cel-wstepu="pas"
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 h-[300px]"
              style={{ left: `${lewo(2)}%`, width: `${SZER}%` }}
            />
            <div
              className="pointer-events-auto absolute inset-0 z-10 overflow-hidden will-change-[clip-path]"
              style={{
                clipPath: `inset(calc((100% - 300px) * (1 - var(--p))) calc(${50 - SZER / 2}% * (1 - var(--p))) 0 calc(${50 - SZER / 2}% * (1 - var(--p))) round calc(12px + 4px * var(--p)))`,
              }}
            >
              <div
                data-srodek
                className="absolute inset-0 animate-opadanie-zdjecie"
                style={{ animationDelay: "160ms" }}
              >
                <div
                  className="absolute inset-0 origin-bottom will-change-transform"
                  style={{
                    scale:
                      "calc(var(--s0, 0.375) + (1 - var(--s0, 0.375)) * var(--p))",
                  }}
                >
                  <Seria sizes="100vw" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
