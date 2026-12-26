"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma } from "@/lib/dane";
import auto from "@/zdjecia/auto-dostawcze.jpg";
import ciagnik from "@/zdjecia/ciagnik-na-lawecie.jpg";
import ekipa from "@/zdjecia/ekipa-przy-aucie.jpg";
import elewacja from "@/zdjecia/praca-z-podnosnika.jpg";
import korytarz from "@/zdjecia/dezynfekcja-korytarza-opryskiwacz.jpg";
import podnosnik from "@/zdjecia/podnosnik-przy-bloku.jpg";
import siatka from "@/zdjecia/montaz-siatki-na-balkonie.jpg";
import szkolenie from "@/zdjecia/hero-szkolenie.jpg";
import { Opowiesc } from "./Opowiesc";
import { ZdjecieNagle } from "./ZdjecieNagle";

// Początek podstrony „O nas” (czarna scena sterowana przewijaniem) i historia firmy pod nim.
// Układ i ruch zdjęć: .poczatek w globals.css. Na telefonie i przy ograniczonym ruchu wszystko stoi.

const PODGLAD = process.env.NODE_ENV === "development";

const HASLO = ["Sprzątamy", "po zgonach,", "zalaniach", "i\u00a0pożarach."];

type Rozdzial = {
  tytul: string;
  tekst: string;
  src: StaticImageData;
  alt: string;
  kat: number;
  kadr?: string;
  brakuje?: string; // czego brakuje od firmy, widoczne tylko lokalnie
  szkic?: boolean; // treść niepotwierdzona, cały rozdział widać tylko lokalnie
};

const wszystkie: Rozdzial[] = [
  {
    tytul: "2009",
    tekst: "Firma działa od sierpnia 2009 roku. Dziś sprzątamy, dezynfekujemy, zwalczamy szkodniki i zabezpieczamy budynki przed gołębiami.",
    src: auto,
    alt: "Auto dostawcze firmy z rysunkiem szczura w masce",
    kat: 3,
    brakuje: "Jak zaczęła się firma i od kiedy sprząta po zgonach",
  },
  {
    tytul: "Szkolenia",
    tekst: "Dezynfekcji uczymy się na szkoleniach, w kombinezonach i\u00a0z\u00a0zamgławiaczem w rękach.",
    src: szkolenie,
    alt: "Szkolenie z dezynfekcji: pracownik w kombinezonie obsługuje zamgławiacz",
    kat: -3,
    kadr: "50% 40%",
    brakuje: "Nazwy szkoleń, kto wydał zaświadczenia i w którym roku",
    szkic: true,
  },
  {
    tytul: "Auta i sprzęt",
    tekst:
      "Na dach i elewację przywozimy podnośnik, a zniszczone rzeczy zabieramy wywrotką.",
    src: podnosnik,
    alt: "Podnośnik koszowy przy bloku mieszkalnym",
    kat: 3,
  },
  {
    tytul: "2024",
    tekst:
      "W listopadzie podpisaliśmy roczną umowę na dezynfekcję w budynkach komunalnych, także po zgonach i po zalaniach.",
    src: korytarz,
    alt: "Pracownik z opryskiwaczem idzie korytarzem w piwnicy budynku",
    kat: -3,
    kadr: "50% 35%",
  },
  {
    tytul: "2026",
    tekst:
      "Od lipca do grudnia podpisaliśmy **19 umów z 10 instytucjami publicznymi**. Umowa ze szpitalem jest na trzy lata.",
    src: ciagnik,
    alt: "Zielony ciągnik z ładowarką na przyczepie, zimą przed budynkiem",
    kat: 3,
    kadr: "50% 60%",
  },
];

const rozdzialy = wszystkie.filter((r) => PODGLAD || !r.szkic);

function Odnosnik({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="font-semibold text-zielony-ciemny underline decoration-1 underline-offset-4 hover:decoration-2">
      {children}
    </a>
  );
}

const od0do1 = (x: number) => Math.min(1, Math.max(0, x));

export function HistoriaFirmy() {
  const scena = useRef<HTMLDivElement>(null);
  const kadr = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = scena.current;
    const k = kadr.current;
    if (!s || !k) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const odTabletu = window.matchMedia("(min-width: 768px)");
    let klatka = 0;
    let p = -1;
    let c = -1;
    const licz = () => {
      klatka = 0;
      if (!odTabletu.matches) return;
      const h = window.innerHeight;
      const gora = s.getBoundingClientRect().top / h; // 1: scena zaraz pod ekranem, 0: kadr staje
      const celP = od0do1((0.74 - gora) / 0.74);
      const celC = od0do1((0.14 - gora) / 0.36);
      // Lekka bezwładność zamiast skakania z kółkiem myszy.
      p = p < 0 ? celP : p + (celP - p) * 0.16;
      c = c < 0 ? celC : c + (celC - c) * 0.16;
      if (Math.abs(celP - p) < 0.0008) p = celP;
      if (Math.abs(celC - c) < 0.0008) c = celC;
      if (p !== celP || c !== celC) klatka = requestAnimationFrame(licz);
      k.style.setProperty("--p", (p * p * (3 - 2 * p)).toFixed(4));
      k.style.setProperty("--c", c.toFixed(4));
    };
    const popros = () => {
      if (!klatka) klatka = requestAnimationFrame(licz);
    };
    licz();
    window.addEventListener("scroll", popros, { passive: true });
    window.addEventListener("resize", popros);

    // Linijki hasła wysuwają się spod maski, gdy wchodzą od dołu ekranu.
    const linie = [...s.querySelectorAll<HTMLElement>(".poczatek-linia")];
    const obserwator = new IntersectionObserver(
      (wpisy) =>
        wpisy.forEach((w) => {
          const nizej = !w.isIntersecting && w.boundingClientRect.top > 0;
          w.target.toggleAttribute("data-czeka", nizej);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.2 },
    );
    linie.forEach((l) => obserwator.observe(l));

    return () => {
      cancelAnimationFrame(klatka);
      window.removeEventListener("scroll", popros);
      window.removeEventListener("resize", popros);
      obserwator.disconnect();
      linie.forEach((l) => l.removeAttribute("data-czeka"));
    };
  }, []);

  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="poczatek">
        <div className="poczatek-tytul">
          <h1 id="h1" className="animate-opadanie">
            O&nbsp;nas: Pogotowie <br className="max-sm:hidden" />
            Sanitarne z&nbsp;Gliwic
          </h1>
          <p className="mt-5 max-w-[600px] animate-opadanie text-lg text-balance text-na-czarnym lg:mt-6">
            Działamy od {firma.odRoku}&nbsp;roku. Pracujemy w&nbsp;Gliwicach, Katowicach, Wrocławiu i&nbsp;Zakopanem oraz
            w&nbsp;okolicach, a&nbsp;na zlecenia jeździmy po całej Polsce.
          </p>
          {/* Od 1280 px przyciski stoją po obu stronach tytułu, niżej jeden obok drugiego pod nim. */}
          <div data-hero-kontakt className="poczatek-przyciski">
            <div className="poczatek-telefon animate-opadanie">
              <PrzyciskOdslon href={firma.telefonHref} className="w-full sm:w-auto">
                Zadzwoń: <span className="liczby">{firma.telefon}</span>
              </PrzyciskOdslon>
            </div>
            <div className="poczatek-formularz animate-opadanie">
              <PrzyciskOdslon href="#kontakt" wariant="jasny" className="w-full sm:w-auto">
                Poproś o kontakt
              </PrzyciskOdslon>
            </div>
          </div>
        </div>

        <div ref={scena} className="poczatek-scena">
          <div ref={kadr} className="poczatek-kadr">
            <div className="poczatek-zdjecie poczatek-zdjecie-1">
              <Image
                src={ekipa}
                alt="Ekipa Pogotowia Sanitarnego wyładowuje sprzęt z oklejonego auta firmy"
                fill
                sizes="(min-width: 1280px) 48vw, 80vw"
                placeholder="blur"
                preload
                className="object-cover object-[50%_60%]"
              />
            </div>
            <div className="poczatek-zdjecie poczatek-zdjecie-2">
              <Image
                src={siatka}
                alt="Pracownik w firmowej bluzie montuje siatkę przeciw ptakom na balkonie"
                fill
                sizes="(min-width: 1280px) 32vw, 56vw"
                placeholder="blur"
                loading="eager"
                className="object-cover object-[50%_35%]"
              />
            </div>
            <div className="poczatek-zdjecie poczatek-zdjecie-3">
              <Image
                src={elewacja}
                alt="Dwóch pracowników w koszu podnośnika przy elewacji kamienicy"
                fill
                sizes="(min-width: 1280px) 32vw, 55vw"
                placeholder="blur"
                loading="eager"
                className="object-cover"
              />
            </div>
          </div>
          <p className="poczatek-haslo">
            {HASLO.map((l) => (
              <span key={l} className="poczatek-linia">
                <span>{l} </span>
              </span>
            ))}
          </p>
        </div>
      </section>

      <section aria-labelledby="historia-h2" className="overflow-x-clip py-12 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 id="historia-h2" className="naglowek-sekcji">
            Nasza firma <br />
            od {firma.odRoku}&nbsp;roku do&nbsp;dziś
          </h2>
          <p className="mt-4 mb-7 max-w-[720px] text-lg text-pretty text-tekst-2 sm:mb-10 lg:mt-6 lg:mb-16">
            Zajmujemy się głównie sprzątaniem <Odnosnik href="/sprzatanie-po-zgonie">po zgonie</Odnosnik>,{" "}
            <Odnosnik href="/sprzatanie-po-zalaniu">po zalaniu</Odnosnik> i&nbsp;
            <Odnosnik href="/sprzatanie-po-pozarze">po pożarze</Odnosnik>, także przy{" "}
            <Odnosnik href="/sprzatanie-z-ubezpieczenia">szkodach z&nbsp;ubezpieczenia</Odnosnik>. Przyjeżdżamy do{" "}
            <Odnosnik href="/gliwice">Gliwic</Odnosnik>, <Odnosnik href="/katowice">Katowic</Odnosnik>,{" "}
            <Odnosnik href="/wroclaw">Wrocławia</Odnosnik> i&nbsp;<Odnosnik href="/zakopane">Zakopanego</Odnosnik> oraz do
            pobliskich miejscowości.
          </p>
          {rozdzialy.map((r) => (
            <div key={r.tytul} className="rozdzial">
              <h3 className="rozdzial-tytul text-zielony-ciemny">{r.tytul}</h3>
              <div className="rozdzial-tekst">
                <Opowiesc tekst={r.tekst} odTabletu />
                {PODGLAD && r.brakuje && (
                  <p className="mt-6 max-w-[460px] rounded-xl border-2 border-dashed border-ramka-pola p-4 text-tekst-2">
                    {r.szkic ? "Rozdział do potwierdzenia. " : ""}Brakuje: {r.brakuje}
                  </p>
                )}
              </div>
              <ZdjecieNagle kat={r.kat} className="rozdzial-zdjecie md:max-lg:mt-3">
                <Image
                  src={r.src}
                  alt={r.alt}
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 480px, 160px"
                  placeholder="blur"
                  className="aspect-square h-auto w-full rounded-xl object-cover md:max-lg:aspect-[4/3] md:max-lg:max-w-[480px]"
                  style={{ objectPosition: r.kadr }}
                />
              </ZdjecieNagle>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
