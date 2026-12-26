"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { bezSierot } from "@/lib/tekst";
import s from "./style.module.css";

// Przekrój domu nocą. Każde wejście ma własną trasę do kuchni; widać jedną, resztę tylko zaznaczają punkty.
const WEJSCIA = [
  {
    id: "garaz",
    nazwa: "Brama garażu",
    opis: "Zamknij bramę i zobacz, czy pod spodem widać światło. Wymień zużytą uszczelkę, a narożniki zabezpiecz blachą.",
    x: 90,
    y: 464,
    trasa: "M22 464H226C242 464 238 424 254 424H520",
  },
  {
    id: "strych",
    nazwa: "Strych",
    opis: "Sprawdź okap, podbitkę i miejsca, gdzie dach styka się ze ścianą. Szpary zamknij siatką stalową o drobnych oczkach.",
    x: 240,
    y: 246,
    trasa: "M70 312 226 282 240 246H434Q440 246 440 252V416Q440 424 448 424H520",
  },
  {
    id: "rura",
    nazwa: "Przejście rury",
    opis: "Obejrzyj ścianę wokół rur w piwnicy i pod zlewem. Małą szczelinę wypełnij wełną stalową i uszczelniaczem, dużą zamuruj.",
    x: 250,
    y: 520,
    trasa: "M22 520H262L276 544H574Q582 544 582 536V432Q582 424 574 424H520",
  },
  {
    id: "kratka",
    nazwa: "Kratka wentylacyjna",
    opis: "Szukaj pękniętych i brakujących kratek, zwłaszcza nisko nad ziemią. Nie zatykaj wentylacji, załóż metalową siatkę.",
    x: 620,
    y: 450,
    trasa: "M768 464H642C630 464 632 450 620 450H590Q582 450 582 442V432Q582 424 574 424H520",
  },
  {
    id: "studzienka",
    nazwa: "Studzienka",
    opis: "Zajrzyj, czy pokrywa jest cała, a kratki ściekowe w piwnicy siedzą mocno. O klapę zwrotną zapytaj hydraulika.",
    x: 724,
    y: 474,
    trasa: "M724 474V556Q724 564 716 564H604Q596 564 596 556V432Q596 424 588 424H520",
  },
];

function Rysunek() {
  return (
    <>
      {/* ziemia */}
      <path d="M-600 470H90V474H250V550H620V470H800V600H-600Z" fill="url(#ziemia)" />
      <g className={s.slaba}>
        <path d="M748 96a26 26 0 1 1-30-34 21 21 0 0 0 30 34Z" />
        {/* garaż: auto i regał */}
        <path d="M118 452V432Q119 424 128 422L142 420 153 402Q156 398 162 398H190Q196 398 199 402L209 420Q220 422 221 432V452H212M128 452H118M146 452H194M157 419 165 405H175V419ZM182 405H190L198 419H182Z" />
        <circle cx="137" cy="454" r="9" />
        <circle cx="203" cy="454" r="9" />
        {/* strych: kartony i walizka */}
        <path d="M330 250V222H366V250M330 230H366M345 222V230M372 250V230H398V250M340 222V204H362V222M466 250V226H506V250M480 226V220H492V226" />
        {/* salon: okno, kanapa, lampa */}
        <path d="M300 292H356V350H300ZM328 292V350M300 321H356M290 430V424M396 430V424M282 424V398Q282 392 288 392H294V404H392V392H398Q404 392 404 398V424ZM294 404V384Q294 376 302 376H384Q392 376 392 384V404M343 376V404M420 430V340M412 430H428M410 340 415 322H425L430 340Z" />
        {/* kuchnia: lodówka, szafki, zlew, stół */}
        <path d="M456 430V330H494V430M456 364H494M488 346V356M488 372V390" />
        <path d="M536 430V382H614V430M532 382H614M562 382V430M588 382V430M568 382V376Q568 366 578 366H582V372M536 330V286H614V330ZM562 286V330M588 286V330" />
        {/* piwnica: pralka, półki ze słoikami */}
        <path d="M282 550V500H324V550M282 512H324M352 550V462M440 550V462M352 490H440M352 520H440M360 490V474H374V490M380 490V474H394V490M402 490V478H424V490M362 520V504H386V520M396 520V504H410V520M416 520V504H430V520" />
        <circle cx="303" cy="531" r="12" />
        {/* rury i kanalizacja */}
        <path d="M-600 514H250M-600 526H250M592 430V560H706M600 430V552H706M742 552H800M742 560H800" />
        <path d="M706 474V584H742V474" />
      </g>
      <g className={s.mocna}>
        <path d="M-600 470H90M620 470H700M748 470H800" />
        <path d="M698 470H750" strokeWidth="4" />
        {/* garaż */}
        <path d="M78 316 250 283M90 314V456M90 474H250" />
        <path d="M90 326V456" strokeWidth="4" />
        {/* dom */}
        <path d="M222 262 435 92 648 262M250 262V390M250 430V512M250 528V550H620V460M620 440V250M250 250H434M446 250H620M250 430H620M434 250V376M446 250V376" />
        <path d="M508 150V104H536V173" />
        {/* kratka */}
        <path d="M614 440H626M614 446H626M614 453H626M614 460H626" />
      </g>
    </>
  );
}

export function Dom() {
  const [wybrane, setWybrane] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const w = WEJSCIA[wybrane];

  // Pierwsza trasa rysuje się, gdy dom wchodzi na ekran. Bez skryptu i przy ograniczonym ruchu od razu jest cała.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.dataset.trasa = "graj";
      return;
    }
    el.dataset.trasa = "czeka";
    const obserwator = new IntersectionObserver(
      ([z]) => {
        if (!z.isIntersecting && z.boundingClientRect.top > 0) return;
        el.dataset.trasa = "graj";
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -45% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.trasa;
    };
  }, []);

  return (
    <>
      <div ref={ref} data-bez-pojaw className={s.dom}>
        <svg viewBox="10 64 780 536" fill="none" role="img" aria-label={`Przekrój domu: trasa gryzonia do kuchni. Wejście: ${w.nazwa}.`}>
          <defs>
            <linearGradient id="ziemia" gradientUnits="userSpaceOnUse" x1="620" y1="0" x2="800" y2="0">
              <stop stopColor="#fff" stopOpacity="0.07" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="odslona" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="600">
              <path key={w.id} d={w.trasa} pathLength={1} className={s.odslona} />
            </mask>
          </defs>
          <path d="M446 250H620V430H446Z" fill="#3dcb6e" fillOpacity="0.1" />
          <Rysunek />
          <path d={w.trasa} mask="url(#odslona)" className={s.trasa} />
          <g key={w.id} className={s.mysz} style={{ offsetPath: `path("${w.trasa}")` } as CSSProperties}>
            <path d="M-9 0C-16-5-20 5-29 0" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="4" cy="-5.4" r="3.4" />
            <circle cx="4" cy="5.4" r="3.4" />
            <path d="M14 0C9-6.5 2-7-4-6.5-12-5.5-12 5.5-4 6.5 2 7 9 6.5 14 0Z" />
          </g>
        </svg>
        <span className={s.pokoj} style={{ left: "67%", top: "37%" }} aria-hidden="true">
          Kuchnia
        </span>
        {WEJSCIA.map((v, i) => (
          <button
            key={v.id}
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            data-wybrane={i === wybrane}
            onClick={() => setWybrane(i)}
            className={s.punkt}
            style={{ left: `${((v.x - 10) / 780) * 100}%`, top: `${((v.y - 64) / 536) * 100}%` }}
          />
        ))}
      </div>

      <div className={s.lista}>
        {WEJSCIA.map((v, i) => (
          <details key={v.id} open={i === wybrane} className={s.wejscie}>
            <summary
              onClick={(e) => {
                e.preventDefault();
                setWybrane(i);
              }}
            >
              {v.nazwa}
            </summary>
            <p>{bezSierot(v.opis)}</p>
          </details>
        ))}
      </div>
    </>
  );
}
