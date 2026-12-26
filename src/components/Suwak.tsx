"use client";

import Image, { type StaticImageData } from "next/image";
import { naKadr } from "@/lib/naKadr";
import { useId, useState } from "react";

type Props = {
  przed: StaticImageData;
  po: StaticImageData;
  altPrzed: string;
  altPo: string;
  tytul: string;
  ramka?: string;
  rozmiary?: string;
};

export function Suwak({
  przed,
  po,
  altPrzed,
  altPo,
  tytul,
  ramka = "aspect-[3/4]",
  rozmiary = "(min-width: 768px) 33vw, 100vw",
}: Props) {
  const [wartosc, setWartosc] = useState(50);
  const id = useId();
  const [, szer, wys] = ramka.match(/aspect-\[(\d+)\/(\d+)\]/) ?? [0, 3, 4];
  const kadr = Number(szer) / Number(wys);

  return (
    <div className={`suwak relative ${ramka} overflow-hidden rounded-xl bg-tlo-2 select-none`}>
      <Image src={po} alt={altPo} fill sizes={naKadr(rozmiary, po, kadr)} className="object-cover" placeholder="blur" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - wartosc}% 0 0)` }}>
        <Image src={przed} alt={altPrzed} fill sizes={naKadr(rozmiary, przed, kadr)} className="object-cover" placeholder="blur" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${wartosc}%` }} aria-hidden="true">
        <span className="suwak-uchwyt absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-czern shadow-[var(--shadow-miekki)]">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" />
          </svg>
        </span>
      </div>
      <span className="absolute top-3 left-3 rounded-md bg-czern/85 px-2 py-1 text-sm font-semibold text-white">Przed</span>
      <span className="absolute top-3 right-3 rounded-md bg-zielony-ciemny px-2 py-1 text-sm font-semibold text-white">Po</span>
      <label htmlFor={id} className="sr-only">
        Porównanie przed i po: {tytul}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={wartosc}
        aria-valuetext={`Zdjęcie przed: ${wartosc}%`}
        onChange={(e) => setWartosc(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
