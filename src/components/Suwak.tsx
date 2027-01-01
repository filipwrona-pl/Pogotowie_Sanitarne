import Image from "@/components/Zdjecie";
import type { StaticImageData } from "next/image";
import { naKadr } from "@/lib/naKadr";
import { useId, type CSSProperties } from "react";
import { Zakres } from "./klient/Zakres";

type Props = {
  przed: StaticImageData;
  po: StaticImageData;
  altPrzed: string;
  altPo: string;
  tytul: string;
  ramka?: string;
  rozmiary?: string;
  kadrPo?: string;
  jakosc?: number;
};

export function Suwak({
  przed,
  po,
  altPrzed,
  altPo,
  tytul,
  ramka = "aspect-[3/4]",
  rozmiary = "(min-width: 1280px) 371px, (min-width: 768px) 30vw, 95vw",
  kadrPo = "",
  jakosc,
}: Props) {
  const id = useId();
  const [, szer, wys] = ramka.match(/aspect-\[(\d+)\/(\d+)\]/) ?? [0, 3, 4];
  const kadr = Number(szer) / Number(wys);

  return (
    <div
      data-zakres
      className={`suwak relative ${ramka} overflow-hidden rounded-xl bg-tlo-2 select-none`}
      style={{ "--ile": 50 } as CSSProperties}
    >
      <Image src={po} alt={altPo} fill sizes={naKadr(rozmiary, po, kadr)} className={`object-cover ${kadrPo}`} placeholder="blur" quality={jakosc} />
      <div className="absolute inset-0" style={{ clipPath: "inset(0 calc(100% - var(--ile) * 1%) 0 0)" }}>
        <Image src={przed} alt={altPrzed} fill sizes={naKadr(rozmiary, przed, kadr)} className="object-cover" placeholder="blur" quality={jakosc} />
        <span className="absolute bottom-0 left-0 rounded-tr-xl bg-white px-3 py-1.5 text-sm font-semibold text-czern sm:px-4 sm:py-2 sm:text-base">Przed</span>
      </div>
      <div className="pointer-events-none absolute inset-0" style={{ clipPath: "inset(0 0 0 calc(var(--ile) * 1%))" }}>
        <span className="absolute right-0 bottom-0 rounded-tl-xl bg-zielony-ciemny px-3 py-1.5 text-sm font-semibold text-white sm:px-4 sm:py-2 sm:text-base">Po</span>
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: "calc(var(--ile) * 1%)" }} aria-hidden="true">
        <span className="suwak-uchwyt absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-czern shadow-[var(--shadow-miekki)]">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" />
          </svg>
        </span>
      </div>
      <label htmlFor={id} className="sr-only">
        Porównanie przed i po: {tytul}
      </label>
      <Zakres
        id={id}
        min={0}
        max={100}
        defaultValue={50}
        opis="Zdjęcie przed: #%"
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
