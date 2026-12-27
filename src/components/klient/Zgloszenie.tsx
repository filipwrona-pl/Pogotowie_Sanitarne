"use client";

import { useState, type ReactNode } from "react";
import { ostatnieZgloszenie } from "@/lib/zgloszenie";

// Dane ostatniego zgłoszenia są tylko w pamięci karty. Po odświeżeniu strony widać `children`.
export function KiedyOddzwonimy({ children }: { children: ReactNode }) {
  const [zgloszenie] = useState(ostatnieZgloszenie);
  return zgloszenie?.oddzwonimy ?? children;
}

export function KartaZgloszenia({ children }: { children: ReactNode }) {
  const [zgloszenie] = useState(ostatnieZgloszenie);
  if (!zgloszenie) return children;
  return (
    <div className="rounded-2xl bg-zielony-ciemny p-2 text-czern">
      <h2 className="px-4 pt-3 pb-4 text-[22px] leading-tight text-white sm:px-6 sm:pt-4 sm:pb-5 sm:text-[22px]">
        Twoje zgłoszenie
      </h2>
      <div className="rounded-xl bg-karta p-5 sm:p-7">
        <dl className="divide-y divide-linia border-b border-linia">
          {[
            ["Sprawa", zgloszenie.sprawa],
            ["Miejscowość", zgloszenie.miejscowosc],
            ["Telefon", zgloszenie.telefon],
          ].map(([etykieta, wartosc]) => (
            <div key={etykieta} className="flex justify-between gap-6 py-4 first:pt-0">
              <dt className="text-tekst-2">{etykieta}</dt>
              <dd className="liczby line-clamp-2 min-w-0 text-right font-semibold break-words">{wartosc}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-tekst-2">
          Jeśli w numerze jest błąd, zadzwoń do nas albo wyślij formularz jeszcze raz.
        </p>
      </div>
    </div>
  );
}
