"use client";

import { useState, type CSSProperties } from "react";
import s from "./style.module.css";

// Fragment ściany przy podłodze w skali 1:1. Rysunki mają viewBox w milimetrach, a --mm przelicza je na ekran.
// Przeglądarka nie zna prawdziwej wielkości ekranu, więc suwak pozwala dopasować ją do monety.
const wMm = (szer: number, wys: number): CSSProperties => ({
  width: `calc(var(--mm) * ${szer})`,
  height: `calc(var(--mm) * ${wys})`,
});

function Olowek() {
  return (
    <svg viewBox="0 0 175 7" style={wMm(175, 7)} className={s.olowek}>
      <path d="M0 0H9V7H0Z" fill="#bfe3cb" />
      <path d="M9 0H15V7H9Z" fill="#b4bbb6" />
      <path d="M10.5 0V7M13 0V7" stroke="#6b726d" strokeWidth="0.4" />
      <path d="M15 0H154V7H15Z" fill="#00872f" />
      <path d="M15 0H154V1.9H15Z" fill="#2c9f54" />
      <path d="M15 5H154V7H15Z" fill="#004d20" />
      <path d="M154 0 172 2.9V4.1L154 7Q156 5.9 154 5 156.4 3.4 154 1.9 156 1 154 0Z" fill="#ead9bb" />
      <path d="M168 2.26 174.6 3.3Q175 3.5 174.6 3.7L168 4.74Q168.8 3.5 168 2.26Z" fill="#0d100e" />
    </svg>
  );
}

function Moneta() {
  return (
    <svg viewBox="0 0 23 23" style={wMm(23, 23)}>
      <circle cx="11.5" cy="11.5" r="11.5" fill="#aeb4b0" />
      <circle cx="11.5" cy="11.5" r="11.1" fill="none" stroke="#858c88" strokeWidth="0.8" strokeDasharray="0.35 0.35" />
      <circle cx="11.5" cy="11.5" r="10.4" fill="#d5d9d6" />
      <circle cx="11.5" cy="11.5" r="9.6" fill="none" stroke="#a3aaa6" strokeWidth="0.25" />
      <path d="M2.4 9A9.6 9.6 0 0 1 14 2.2" fill="none" stroke="#fff" strokeWidth="0.5" strokeLinecap="round" />
      <text x="11.5" y="13.4" textAnchor="middle" className={s.nominal} fontSize="10.5">
        1
      </text>
      <text x="11.5" y="18.4" textAnchor="middle" className={s.nominal} fontSize="4.2">
        ZŁ
      </text>
    </svg>
  );
}

function DziuraMyszy() {
  return (
    <svg viewBox="-3 -3 12 12" style={wMm(12, 12)} className={s.dziuraMyszy}>
      <path d="M2.7-.9 4.3-.7 6.1.1 6.9 1.9 7 3.6 6.4 5.6 4.6 6.8 2.7 7-.1 5.7-.9 3.6-.5 1.4.9 0Z" fill="#d9dcd3" />
      <path d="M2.9.02 4.4.3 5.4 1.2 6 2.8 5.7 4.4 4.7 5.6 3.1 6 1.5 5.6.4 4.6 0 3 .5 1.4 1.5.4Z" fill="#0d100e" />
    </svg>
  );
}

function DziuraSzczura() {
  return (
    <svg viewBox="-2 -3 19.5 18" style={wMm(19.5, 18)}>
      <path d="M-1.8 15-1.4 11-2 7.4-.6 3.4 1.8.4 5-1.4 8.8-1.7 12.6-.4 15.6 2.2 16.8 5.8 16.4 9.4 17 12.6 16.6 15Z" fill="#d9dcd3" />
      <path d="M.7 15 .1 11.6.5 9.6 0 7.4 1 4.2 2.6 2.4 4.6.7 7.6 0 10.4.5 12.6 1.9 14.3 4.3 15 7.4 14.5 9.8 14.9 12.2 14.4 15Z" fill="#0d100e" />
      <path d="M1.7 4.6 3 5.2M3.4 2.5 4.4 3.6M12 2.4 11.2 3.6M13.6 5.2 12.4 5.8" stroke="#6b726d" strokeWidth="0.3" strokeLinecap="round" />
    </svg>
  );
}

export function Otwory() {
  const [skala, setSkala] = useState(100);

  return (
    <div className={s.otwory} style={{ "--skala": skala / 100 } as CSSProperties}>
      <div className={s.scianka}>
        <div className={`wrap ${s.miary}`}>
          <div className={s.miara}>
            <p className={s.liczba}>
              6<span> mm</span>
            </p>
            <p className="mt-3 max-w-[300px] text-lg">
              <strong>Mysz.</strong> Otwór węższy niż ołówek.
            </p>
            <div className={s.przedmioty} aria-hidden="true">
              <Olowek />
              <DziuraMyszy />
            </div>
          </div>
          <div className={s.miara}>
            <p className={s.liczba}>
              15<span> mm</span>
            </p>
            <p className="mt-3 max-w-[380px] text-lg">
              <strong>Szczur.</strong> Otwór mniejszy niż moneta 1&nbsp;zł.
            </p>
            <div className={s.przedmioty} aria-hidden="true">
              <DziuraSzczura />
              <Moneta />
            </div>
          </div>
        </div>
      </div>
      <div className={`wrap ${s.dopasuj}`}>
        <label htmlFor="skala-ekranu" className="max-w-[560px] text-tekst-2">
          Na ekranie wielkość jest przybliżona. Przyłóż monetę 1&nbsp;zł i&nbsp;przesuń suwak, aż rysunek będzie taki sam.
        </label>
        <input
          id="skala-ekranu"
          type="range"
          min={70}
          max={130}
          value={skala}
          aria-valuetext={`${skala}% wielkości początkowej`}
          onChange={(e) => setSkala(Number(e.target.value))}
          className={s.suwak}
        />
      </div>
    </div>
  );
}
