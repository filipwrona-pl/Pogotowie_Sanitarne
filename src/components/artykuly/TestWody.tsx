"use client";

import { useState } from "react";
import { firma } from "@/lib/dane";

const KANALIZACJA = "Woda z kanalizacji lub powodzi";
const NIC = "Nic z tej listy";
const OBJAWY = [
  "Woda stała kilka godzin albo dłużej",
  "Weszła pod panele lub deski",
  "Na ścianie widać linię wilgoci",
  "Mokra jest piwnica albo miejsce bez okna",
  "Po kilku dniach nadal czuć stęchliznę",
  KANALIZACJA,
];

function wynik(zaznaczone: string[]) {
  if (zaznaczone.includes(KANALIZACJA)) {
    return { tytul: "Potrzebna dezynfekcja", opis: "Taka woda niesie bakterie. Załóż kalosze, gumowe rękawice i maseczkę, nie wpuszczaj dzieci." };
  }
  if (zaznaczone.includes(NIC)) {
    return { tytul: "Zwykle wystarczy wietrzenie", opis: "Pod warunkiem, że woda była czysta i zebrano ją od razu." };
  }
  if (zaznaczone.length) {
    return { tytul: "Samo wietrzenie może nie wystarczyć", opis: "Woda mogła wejść w podłogę albo w ścianę. Sprawdź pod listwą lub panelem." };
  }
  return { tytul: "Zaznacz, co się zgadza", opis: "Tu zobaczysz, czy wystarczy otworzyć okna." };
}

// Z każdym zaznaczonym objawem podnosi się poziom wody w karcie.
export function TestWody() {
  const [zaznaczone, setZaznaczone] = useState<string[]>([]);
  const { tytul, opis } = wynik(zaznaczone);
  const objawy = zaznaczone.filter((z) => z !== NIC);
  const poziom = 0.1 + (objawy.length / OBJAWY.length) * 0.9;

  // „Nic z tej listy” wyklucza pozostałe odpowiedzi.
  function zmien(o: string, wlaczone: boolean) {
    if (!wlaczone) setZaznaczone(zaznaczone.filter((x) => x !== o));
    else setZaznaczone(o === NIC ? [NIC] : [...objawy, o]);
  }

  return (
    <div className="woda">
      <div aria-hidden="true" className="woda-poziom" style={{ transform: `translateY(${(1 - poziom) * 100}%)` }} />
      <fieldset className="relative">
        <legend className="font-display text-[22px] leading-tight font-extrabold tracking-tight sm:text-[28px]">
          Co widzisz u&nbsp;siebie?
        </legend>
        <div className="mt-3 sm:mt-4 lg:grid lg:grid-cols-2 lg:gap-x-10">
          {[...OBJAWY, NIC].map((o) => (
            <label key={o} className="art-pole">
              <input
                type="checkbox"
                checked={zaznaczone.includes(o)}
                onChange={(e) => zmien(o, e.target.checked)}
              />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" className="woda-wynik">
        <p className="font-display text-[28px] leading-tight font-extrabold tracking-tight sm:text-[36px]">{tytul}</p>
        <p className="mt-2">
          {opis}
          {objawy.length > 0 && (
            <>
              {" "}
              Możemy usunąć wodę, posprzątać i&nbsp;wywieźć zniszczone rzeczy. Zadzwoń:{" "}
              <a href={firma.telefonHref} className="liczby inline-block py-2.5 font-semibold whitespace-nowrap underline underline-offset-4">
                {firma.telefon}
              </a>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
