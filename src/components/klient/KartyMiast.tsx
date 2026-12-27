"use client";

import { useEffect, useRef, type HTMLAttributes, type SyntheticEvent } from "react";
import { ustawWybor } from "@/lib/wybor";

// Mapa rusza dopiero, gdy kursor zatrzyma się na karcie. Przy szybkim przejeździe przez rząd stoi.
const POSTOJ_MAPY = 90;

// Wskazana karta [data-karta] otwiera zdjęcie, a po chwili przybliża mapę. Wszystko wraca po zjechaniu
// z całego rzędu, żeby w przerwach między kartami mapa nie skakała.
export function KartyMiast(p: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const zegar = useRef(0);

  // Zamknięte zdjęcie jest przycięte do zera, więc leniwe wczytywanie ruszałoby dopiero po najechaniu.
  // Pobieramy je, gdy sekcja się zbliża, i tylko tam, gdzie jest kursor.
  useEffect(() => {
    const ul = ref.current!.querySelector("ul")!;
    if (!window.matchMedia("(hover: hover)").matches) return;
    const obserwator = new IntersectionObserver(
      ([wpis]) => {
        if (!wpis.isIntersecting) return;
        obserwator.disconnect();
        ul.querySelectorAll("img").forEach((img) => {
          img.loading = "eager";
          img.decode().catch(() => {});
        });
      },
      { rootMargin: "1000px 0px" },
    );
    obserwator.observe(ul);
    return () => {
      obserwator.disconnect();
      window.clearTimeout(zegar.current);
    };
  }, []);

  const wskaz = (slug: string) => {
    const el = ref.current!;
    ustawWybor(el, `karta:${slug}`);
    window.clearTimeout(zegar.current);
    zegar.current = window.setTimeout(() => ustawWybor(el, `mapa:${slug}`), POSTOJ_MAPY);
  };
  const karta = (e: SyntheticEvent) => (e.target as Element).closest<HTMLElement>("[data-karta]");

  return (
    <div
      ref={ref}
      data-stan="karta: mapa:"
      onPointerOver={(e) => {
        const k = karta(e);
        if (!k || k.contains(e.relatedTarget as Node | null)) return;
        // Zdjęcie otwiera się kołem od miejsca, w którym kursor wszedł na kartę.
        const r = k.getBoundingClientRect();
        k.style.setProperty("--kx", `${e.clientX - r.left}px`);
        k.style.setProperty("--ky", `${e.clientY - r.top}px`);
        wskaz(k.dataset.karta!);
      }}
      onPointerOut={(e) => {
        const ul = (e.target as Element).closest("ul");
        if (ul && !ul.contains(e.relatedTarget as Node | null)) wskaz("");
      }}
      onFocus={(e) => karta(e) && wskaz(karta(e)!.dataset.karta!)}
      onBlur={(e) => karta(e) && wskaz("")}
      {...p}
    />
  );
}
