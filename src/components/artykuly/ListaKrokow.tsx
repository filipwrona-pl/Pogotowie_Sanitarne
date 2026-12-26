"use client";

import { useState } from "react";
import { firma } from "@/lib/dane";

const PRZED = [
  "Przyczyna szkody usunięta",
  "Zdjęcia każdego pokoju i zniszczonych rzeczy",
  "Spis rzeczy z rokiem zakupu i ceną",
  "Szkoda zgłoszona, mam jej numer",
  "Zgoda na sprzątanie na piśmie",
];
const POTEM = ["Rachunki odłożone w jedno miejsce"];

// Karta do odhaczania. Zaznaczenia zostają tylko do odświeżenia strony.
export function ListaKrokow() {
  const [gotowe, setGotowe] = useState<string[]>([]);
  const ile = PRZED.filter((k) => gotowe.includes(k)).length;

  const pola = (kroki: string[]) =>
    kroki.map((k) => (
      <label key={k} className="art-pole">
        <input
          type="checkbox"
          checked={gotowe.includes(k)}
          onChange={(e) => setGotowe((g) => (e.target.checked ? [...g, k] : g.filter((x) => x !== k)))}
        />
        {k}
      </label>
    ));

  return (
    <fieldset id="karta-szkody" className="karta-szkody scroll-mt-28">
      <legend className="sr-only">Karta szkody, lista do odhaczenia</legend>
      <div className="flex items-baseline justify-between gap-4">
        <p aria-hidden="true" className="font-display text-[28px] leading-tight font-extrabold tracking-tight sm:text-[28px]">
          Karta szkody
        </p>
        <p aria-live="polite" className="liczby font-semibold whitespace-nowrap text-zielony-ciemny">
          {ile === PRZED.length ? "Masz komplet" : `${ile} z ${PRZED.length}`}
        </p>
      </div>
      <div role="group" aria-labelledby="karta-przed" className="mt-4">
        <p id="karta-przed" className="pb-2 text-tekst-2">Przed sprzątaniem</p>
        {pola(PRZED)}
      </div>
      {ile === PRZED.length ? (
        <p className="mt-3">
          Możesz umówić sprzątanie:{" "}
          <a
            href={firma.telefonHref}
            className="liczby inline-flex min-h-11 items-center font-semibold whitespace-nowrap text-zielony-ciemny underline underline-offset-4"
          >
            {firma.telefon}
          </a>
        </p>
      ) : null}
      <div role="group" aria-labelledby="karta-potem" className="mt-3">
        <p id="karta-potem" className="pb-2 text-tekst-2">Po sprzątaniu</p>
        {pola(POTEM)}
      </div>
    </fieldset>
  );
}
