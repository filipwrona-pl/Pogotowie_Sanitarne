import Image from "@/components/Zdjecie";
import type { CSSProperties } from "react";
import { Zakres } from "@/components/klient/Zakres";
import pojemnikiPo from "./pojemniki-po.jpg";
import pojemnikiPrzed from "./pojemniki-przed.jpg";
import s from "./style.module.css";

const ROZMIARY = "(min-width: 1240px) 580px, (min-width: 1024px) 46vw, 100vw";

// Start na 62%, żeby od razu było widać stertę odpadów, a obok kawałek czystego przejścia.
export function SuwakPojemnikow() {
  return (
    <div data-zakres className={`suwak ${s.suwak}`} style={{ "--ile": 62 } as CSSProperties}>
      <Image src={pojemnikiPo} alt="To samo przejście między pojemnikami po wywozie, bez śmieci" fill sizes={ROZMIARY} preload placeholder="blur" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: "inset(0 calc(100% - var(--ile) * 1%) 0 0)" }}>
        <Image
          src={pojemnikiPrzed}
          alt="Kartony, deski i śmieci rozrzucone między pojemnikami na odpady przy bloku"
          fill
          sizes={ROZMIARY}
          preload
          placeholder="blur"
          className="object-cover"
        />
        <span className={`${s.etykieta} left-0 rounded-tr-xl bg-white text-czern`}>Przed</span>
      </div>
      <div className="absolute inset-0" style={{ clipPath: "inset(0 0 0 calc(var(--ile) * 1%))" }} aria-hidden="true">
        <span className={`${s.etykieta} right-0 rounded-tl-xl bg-zielony-ciemny text-white`}>Po</span>
      </div>
      <div className={s.linia} style={{ left: "calc(var(--ile) * 1%)" }} aria-hidden="true">
        <span className="suwak-uchwyt absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-czern">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" />
          </svg>
        </span>
      </div>
      <Zakres
        min={0}
        max={100}
        defaultValue={62}
        aria-label="Porównanie przed i po: przejście między pojemnikami na odpady"
        opis="Zdjęcie przed: #%"
        className={s.zakres}
      />
    </div>
  );
}
