"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { firma, opinie } from "@/lib/dane";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";

// Sekcja opinii: u góry duży napis przesuwa się w poziomie
// razem z przewijaniem strony, pod nim karty opinii, na dole liczby z Fixly.
// Opinie z Fixly w poziomym pasku: jadą płynnie i bez końca (lista jest
// powtórzona trzy razy, po pierwszej kopii pasek wraca niezauważalnie o jej szerokość).
// Stają, gdy kursor jest na opiniach albo fokus w sekcji, gdy pasek jest poza ekranem,
// i przy ograniczonym ruchu. Myszką można je złapać i przesuwać,
// palcem i strzałkami klawiatury przewija się je normalnie. Po dotknięciu palcem karuzela już sama nie rusza.
const SZYBKOSC = 38; // px na sekundę
const bezZmian = () => () => {};

export function OpinieKaruzela() {
  const pasek = useRef<HTMLUListElement>(null);
  const napis = useRef<HTMLDivElement>(null);
  // Kopie listy dochodzą dopiero w przeglądarce; w HTML z serwera każda opinia jest raz.
  const wPrzegladarce = useSyncExternalStore(bezZmian, () => true, () => false);
  const lista = wPrzegladarce ? [...opinie, ...opinie, ...opinie] : opinie;
  const [wstrzymane, setWstrzymane] = useState(false);
  const [dotknieta, setDotknieta] = useState(false);
  const [widoczny, setWidoczny] = useState(false);
  const [ograniczonyRuch, setOgraniczonyRuch] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ustaw = () => setOgraniczonyRuch(mq.matches);
    ustaw();
    mq.addEventListener("change", ustaw);
    const el = pasek.current;
    const obserwator = new IntersectionObserver(
      ([w]) => setWidoczny(w.isIntersecting),
      { threshold: 0.4 },
    );
    if (el) obserwator.observe(el);
    return () => {
      mq.removeEventListener("change", ustaw);
      obserwator.disconnect();
    };
  }, []);

  // Duży napis przesuwa się tylko przy przewijaniu strony, z lekką bezwładnością. Przy ograniczonym ruchu stoi.
  useEffect(() => {
    const el = napis.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let klatka = 0;
    let teraz = Number.NaN;
    const licz = () => {
      klatka = 0;
      if (mq.matches) {
        el.style.transform = "";
        return;
      }
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      const cel = (window.innerHeight - r.top) * 0.45;
      teraz = Number.isNaN(teraz) ? cel : teraz + (cel - teraz) * 0.14;
      if (Math.abs(cel - teraz) > 0.3) klatka = requestAnimationFrame(licz);
      else teraz = cel;
      const pol = el.scrollWidth / 2;
      const x = -(((teraz % pol) + pol) % pol);
      el.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    };
    const naPrzewijanie = () => {
      if (!klatka) klatka = requestAnimationFrame(licz);
    };
    licz();
    window.addEventListener("scroll", naPrzewijanie, { passive: true });
    window.addEventListener("resize", naPrzewijanie);
    return () => {
      cancelAnimationFrame(klatka);
      window.removeEventListener("scroll", naPrzewijanie);
      window.removeEventListener("resize", naPrzewijanie);
    };
  }, []);

  const jedzie = !dotknieta && !wstrzymane && widoczny && !ograniczonyRuch;
  const poz = useRef(0);
  const [lapie, setLapie] = useState(false);
  const chwyt = useRef<{ x: number; start: number; id: number } | null>(null);

  // Szerokość jednej kopii listy (od pierwszej karty do jej powtórki).
  const polowa = () => {
    const el = pasek.current;
    if (!el) return 0;
    const karty = el.children;
    const n = opinie.length;
    if (karty.length < 2 * n) return 0;
    return (
      (karty[n] as HTMLElement).offsetLeft -
      (karty[0] as HTMLElement).offsetLeft
    );
  };
  const zawin = (x: number) => {
    const p = polowa();
    if (!p) return x;
    // Pasek zawsze stoi w środkowej z trzech kopii listy: z lewej i z prawej są karty.
    return ((((x - p) % p) + p) % p) + p;
  };

  useEffect(() => {
    if (!jedzie) return;
    const el = pasek.current;
    if (!el) return;
    let klatka = 0;
    let poprzednia = performance.now();
    // Gdy ktoś przewinął pasek sam (palcem, strzałką), jedź dalej od tego miejsca.
    if (Math.abs(el.scrollLeft - poz.current) > 2) poz.current = el.scrollLeft;
    const krok = (t: number) => {
      const dt = Math.min(64, t - poprzednia);
      poprzednia = t;
      poz.current = zawin(poz.current + (dt / 1000) * SZYBKOSC);
      el.scrollLeft = poz.current;
      klatka = requestAnimationFrame(krok);
    };
    klatka = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(klatka);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jedzie]);

  useEffect(() => {
    const el = pasek.current;
    if (!el) return;
    const ustaw = () => {
      el.scrollLeft = zawin(el.scrollLeft);
      poz.current = el.scrollLeft;
    };
    ustaw();
    // Po przewinięciu palcem wraca do środkowej kopii listy, więc pasek nie ma końca.
    const poPrzewinieciu = () => {
      if (Math.abs(zawin(el.scrollLeft) - el.scrollLeft) > 1) ustaw();
    };
    window.addEventListener("resize", ustaw);
    el.addEventListener("scrollend", poPrzewinieciu);
    return () => {
      window.removeEventListener("resize", ustaw);
      el.removeEventListener("scrollend", poPrzewinieciu);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wPrzegladarce]);

  // Łapanie myszką: przeciąganie przesuwa pasek w prawo i w lewo.
  const naChwyt = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = e.currentTarget;
    chwyt.current = { x: e.clientX, start: el.scrollLeft, id: e.pointerId };
    el.setPointerCapture(e.pointerId);
    setLapie(true);
  };
  const naRuch = (e: React.PointerEvent<HTMLUListElement>) => {
    const c = chwyt.current;
    if (!c || c.id !== e.pointerId) return;
    const el = e.currentTarget;
    const x = zawin(c.start - (e.clientX - c.x));
    el.scrollLeft = x;
    poz.current = x;
  };
  const naPuszczenie = (e: React.PointerEvent<HTMLUListElement>) => {
    if (!chwyt.current) return;
    chwyt.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId))
      e.currentTarget.releasePointerCapture(e.pointerId);
    setLapie(false);
  };

  return (
    <div
      onFocus={() => setWstrzymane(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setWstrzymane(false);
      }}
    >
      <h3 className="sr-only">Opinie klientów z Fixly</h3>
      <div
        aria-hidden="true"
        className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden select-none"
      >
        <div ref={napis} className="napis-przesuw">
          {[0, 1].map((kopia) => (
            <span key={kopia} className="flex shrink-0 items-center">
              {[0, 1, 2].map((i) => (
                <span key={i} className="flex items-center">
                  <span
                    data-napis="Opinie klientów z Fixly"
                    className="font-display text-[40px] leading-[1.15] tracking-[-0.02em] whitespace-nowrap before:content-[attr(data-napis)] sm:text-[88px] lg:text-[120px]"
                  />
                  <Star className="mx-4 size-6 shrink-0 fill-zielony text-zielony sm:mx-10 sm:size-12" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <ul
        ref={pasek}
        aria-label="Opinie klientów z Fixly"
        tabIndex={0}
        onPointerEnter={(e) => e.pointerType === "mouse" && setWstrzymane(true)}
        onPointerLeave={(e) =>
          e.pointerType === "mouse" && !chwyt.current && setWstrzymane(false)
        }
        onPointerDown={naChwyt}
        onPointerMove={naRuch}
        onPointerUp={naPuszczenie}
        onPointerCancel={naPuszczenie}
        onLostPointerCapture={(e) => {
          naPuszczenie(e);
          const r = e.currentTarget.getBoundingClientRect();
          const nad =
            e.clientX >= r.left &&
            e.clientX <= r.right &&
            e.clientY >= r.top &&
            e.clientY <= r.bottom;
          if (!nad) setWstrzymane(false);
        }}
        onTouchStart={() => setDotknieta(true)}
        className={`relative left-1/2 mt-6 flex w-screen -translate-x-1/2 gap-3 sm:mt-10 sm:gap-5 overflow-x-auto px-5 pb-2 focus-visible:-outline-offset-3 [scrollbar-width:none] md:px-[max(32px,calc((100vw-1240px)/2+32px))] [&::-webkit-scrollbar]:hidden ${lapie ? "cursor-grabbing select-none" : "cursor-grab"}`}
      >
        {lista.map((o, i) => (
          <li
            key={`${i}-${o.autor}-${o.miasto}`}
            aria-hidden={
              (wPrzegladarce &&
                (i < opinie.length || i >= 2 * opinie.length)) ||
              undefined
            }
            className="flex w-[74vw] max-w-[380px] shrink-0 flex-col rounded-xl border border-linia bg-karta p-5 sm:w-[360px] sm:p-6 lg:w-[380px]"
          >
            <div className="flex items-center justify-between">
              <span
                className="flex gap-0.5"
                role="img"
                aria-label="Ocena 5 na 5"
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    aria-hidden="true"
                    className="size-4 fill-zielony text-zielony"
                  />
                ))}
              </span>
              <span className="liczby text-sm text-tekst-2">5/5</span>
            </div>
            <blockquote className="mt-3 flex-1 text-[16px] leading-normal sm:mt-5 sm:text-[16px] sm:leading-relaxed text-pretty">
              „{o.tresc}”
            </blockquote>
            <p className="mt-4 flex items-center gap-3 border-t border-linia pt-3 sm:mt-6 sm:pt-4 text-[16px]">
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-mieta font-semibold text-zielony-ciemny"
              >
                {o.autor.charAt(0)}
              </span>
              <span>
                <span className="block font-semibold">
                  {o.autor}, {o.miasto}
                </span>
                <span className="block text-sm text-tekst-2">
                  {o.usluga}, {o.data}
                </span>
              </span>
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-6 overflow-hidden sm:mt-14 rounded-xl border border-linia bg-tlo">
        <dl className="grid grid-cols-2 gap-px border-b border-linia bg-linia">
          <div className="bg-tlo px-5 py-4 sm:px-8 sm:py-9">
            <dt className="sr-only">Średnia ocena na Fixly</dt>
            <dd className="flex items-center gap-2 font-display text-[28px] leading-none sm:text-[64px]">
              {firma.fixlyOcena}
              <Star
                aria-hidden="true"
                className="size-5 fill-zielony text-zielony sm:size-10"
              />
            </dd>
            <dd className="mt-1.5 text-[16px] text-tekst-2 sm:mt-3">
              średnia ocena na Fixly
            </dd>
          </div>
          <div className="bg-tlo px-5 py-4 sm:px-8 sm:py-9">
            <dt className="sr-only">Liczba opinii na Fixly</dt>
            <dd className="font-display text-[28px] leading-none sm:text-[64px]">
              {firma.fixlyOpinie}
            </dd>
            <dd className="mt-1.5 text-[16px] text-tekst-2 sm:mt-3">
              opinii klientów na Fixly
            </dd>
          </div>
        </dl>
        <div className="flex flex-col gap-4 px-5 pt-4 pb-5 sm:gap-6 sm:px-8 sm:py-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <a
              href={firma.fixlyUrl}
              target="_blank"
              rel="noopener"
              className="group -my-2 inline-flex min-h-11 items-center gap-1 text-lg font-semibold text-zielony-ciemny"
            >
              <span className="podkreslenie">
                Zobacz wszystkie opinie na Fixly
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="strzalka strzalka-ukos size-4"
              />
            </a>
            <p className="mt-2 text-sm text-tekst-2">
              Opinie pochodzą z serwisu Fixly. Pokazujemy wybrane z lat
              2025–2026.
            </p>
          </div>
          <PrzyciskOdslon
            href={firma.telefonHref}
            className="w-full shrink-0 lg:w-auto"
          >
            Zadzwoń: <span className="liczby">{firma.telefon}</span>
          </PrzyciskOdslon>
        </div>
      </div>
    </div>
  );
}
