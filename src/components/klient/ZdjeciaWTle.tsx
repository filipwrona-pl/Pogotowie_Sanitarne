"use client";

import { useEffect } from "react";

// Po wczytaniu strony pobiera i dekoduje dalsze zdjęcia, po kolei od góry, żeby były gotowe,
// zanim ktoś do nich przewinie. Pomija zdjęcia ukryte na danym ekranie i nie działa,
// gdy w telefonie włączone jest oszczędzanie danych.
export function ZdjeciaWTle() {
  useEffect(() => {
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    let koniec = false;

    const pobierz = async () => {
      const kolejka = [...document.querySelectorAll<HTMLImageElement>('main img[loading="lazy"]')].filter(
        (img) => img.getClientRects().length || img.closest("[data-dla]")?.parentElement?.getClientRects().length,
      );
      const nastepne = async () => {
        for (let img = kolejka.shift(); img && !koniec; img = kolejka.shift()) {
          img.loading = "eager";
          await img.decode().catch(() => {});
        }
      };
      await Promise.all([nastepne(), nastepne()]);
    };

    if (document.readyState === "complete") pobierz();
    else window.addEventListener("load", pobierz, { once: true });
    return () => {
      koniec = true;
      window.removeEventListener("load", pobierz);
    };
  }, []);

  return null;
}
