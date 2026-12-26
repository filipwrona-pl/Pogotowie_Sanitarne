"use client";

import Image from "next/image";
import { useState } from "react";
import wiataPo from "@/zdjecia/wiata-meble-po.jpg";
import wiataPrzed from "@/zdjecia/wiata-meble-przed.jpg";
import s from "./style.module.css";

const ROZMIARY = "(min-width: 1024px) 50vw, 100vw";

// Start na 74%, żeby od razu było widać stertę mebli, a obok kawałek pustej wiaty.
export function SuwakWiaty() {
  const [ile, setIle] = useState(74);

  return (
    <div className={`suwak ${s.suwak}`}>
      <Image src={wiataPo} alt="Ta sama wiata po wywiezieniu mebli, pusta" fill sizes={ROZMIARY} loading="eager" placeholder="blur" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - ile}% 0 0)` }}>
        <Image
          src={wiataPrzed}
          alt="Wiata śmietnikowa zawalona starymi meblami: kanapa, szafka, materac i fotel biurowy"
          fill
          sizes={ROZMIARY}
          loading="eager"
          placeholder="blur"
          className="object-cover"
        />
        <span className={`${s.etykieta} left-0 rounded-tr-xl bg-white text-czern`}>Przed</span>
      </div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${ile}%)` }} aria-hidden="true">
        <span className={`${s.etykieta} right-0 rounded-tl-xl bg-zielony text-white`}>Po</span>
      </div>
      <div className={s.linia} style={{ left: `${ile}%` }} aria-hidden="true">
        <span className="suwak-uchwyt absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-czern">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" />
          </svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={ile}
        aria-label="Porównanie przed i po: wiata śmietnikowa z meblami"
        aria-valuetext={`Zdjęcie przed: ${ile}%`}
        onChange={(e) => setIle(Number(e.target.value))}
        className={s.zakres}
      />
    </div>
  );
}
