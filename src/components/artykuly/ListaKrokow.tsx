import { Komplet } from "@/components/klient/Komplet";
import { firma } from "@/lib/dane";

const PRZED = [
  "Przyczyna szkody usunięta",
  "Zdjęcia każdego pokoju i zniszczonych rzeczy",
  "Spis rzeczy z rokiem zakupu i ceną",
  "Szkoda zgłoszona, mam jej numer",
  "Zgoda na sprzątanie na piśmie",
];
const POTEM = ["Rachunki odłożone w jedno miejsce"];

const pola = (kroki: string[]) =>
  kroki.map((k) => (
    <label key={k} className="art-pole">
      <input type="checkbox" autoComplete="off" />
      {k}
    </label>
  ));

// Karta do odhaczania. Zaznaczenia zostają tylko do odświeżenia strony.
export function ListaKrokow() {
  return (
    <Komplet id="karta-szkody" className="karta-szkody scroll-mt-28">
      <legend className="sr-only">Karta szkody, lista do odhaczenia</legend>
      <div className="flex items-baseline justify-between gap-4">
        <p aria-hidden="true" className="font-display text-[28px] leading-tight font-extrabold tracking-tight sm:text-[28px]">
          Karta szkody
        </p>
        <p aria-live="polite" data-licznik className="liczby font-semibold whitespace-nowrap text-zielony-ciemny">
          {`0 z ${PRZED.length}`}
        </p>
      </div>
      <div role="group" data-przed aria-labelledby="karta-przed" className="mt-4">
        <p id="karta-przed" className="pb-2 text-tekst-2">Przed sprzątaniem</p>
        {pola(PRZED)}
      </div>
      <p data-komplet hidden className="mt-3">
        Możesz umówić sprzątanie:{" "}
        <a
          href={firma.telefonHref}
          className="liczby inline-flex min-h-11 items-center font-semibold whitespace-nowrap text-zielony-ciemny underline underline-offset-4"
        >
          {firma.telefon}
        </a>
      </p>
      <div role="group" aria-labelledby="karta-potem" className="mt-3">
        <p id="karta-potem" className="pb-2 text-tekst-2">Po sprzątaniu</p>
        {pola(POTEM)}
      </div>
    </Komplet>
  );
}
