"use client";

import { useEffect, useState } from "react";

// Spis treści obok artykułu lub dokumentu. Zaznacza rozdział, który jest teraz pod nagłówkiem strony.
export function SpisTresci({
  rozdzialy,
  naglowek = "W tym artykule",
}: {
  rozdzialy: { id: string; tytul: string }[];
  naglowek?: string;
}) {
  const [aktywny, setAktywny] = useState(rozdzialy[0]?.id);

  useEffect(() => {
    let klatka = 0;
    const sprawdz = () => {
      klatka = 0;
      let biezacy = rozdzialy[0]?.id;
      for (const r of rozdzialy) {
        const el = document.getElementById(r.id);
        if (el && el.getBoundingClientRect().top <= 160) biezacy = r.id;
      }
      setAktywny(biezacy);
    };
    const naPrzewijanie = () => {
      if (!klatka) klatka = requestAnimationFrame(sprawdz);
    };
    window.addEventListener("scroll", naPrzewijanie, { passive: true });
    naPrzewijanie();
    return () => {
      window.removeEventListener("scroll", naPrzewijanie);
      cancelAnimationFrame(klatka);
    };
  }, [rozdzialy]);

  return (
    <nav aria-label="Spis treści" className="blog-spis">
      <p className="font-semibold">{naglowek}</p>
      <ol>
        {rozdzialy.map((r) => (
          <li key={r.id}>
            <a href={`#${r.id}`} aria-current={aktywny === r.id ? "location" : undefined}>
              {r.tytul}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
