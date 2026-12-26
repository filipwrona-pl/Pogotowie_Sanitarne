"use client";

import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { useEffect, useState } from "react";
import { firma } from "@/lib/dane";

export function PasekMobilny() {
  const [widoczny, setWidoczny] = useState(false);
  const [przyFormularzu, setPrzyFormularzu] = useState(false);

  // Pojawia się, gdy przyciski z hero schowają się pod nagłówkiem, i zostaje do końca strony.
  // Przy formularzu zostaje samo „Zadzwoń”, żeby drugi przycisk nie udawał wysyłki.
  useEffect(() => {
    const przyciski = document.querySelector("[data-hero-kontakt]");
    if (!przyciski) return;
    const formularz = document.querySelector("#kontakt form");
    const ustaw = () => {
      setWidoczny(przyciski.getBoundingClientRect().bottom < 84);
      const f = formularz?.getBoundingClientRect();
      setPrzyFormularzu(!!f && f.top < window.innerHeight - 84 && f.bottom > 84);
    };
    window.addEventListener("scroll", ustaw, { passive: true });
    window.addEventListener("resize", ustaw);
    ustaw();
    return () => {
      window.removeEventListener("scroll", ustaw);
      window.removeEventListener("resize", ustaw);
    };
  }, []);

  // Przy widocznym pasku słuchawka w nagłówku znika, żeby na ekranie nie było trzech czerwonych przycisków.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-pasek", widoczny);
    return () => document.documentElement.removeAttribute("data-pasek");
  }, [widoczny]);

  return (
    <div
      className={`pasek-mobilny fixed inset-x-0 bottom-0 z-40 border-t border-linia bg-tlo/95 px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-sm transition-transform duration-300 ease-[var(--ease-miekki)] lg:hidden ${
        widoczny ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!widoczny}
    >
      <div className={`grid gap-2 ${przyFormularzu ? "" : "grid-cols-[auto_1fr]"}`}>
        {przyFormularzu ? null : (
          <PrzyciskOdslon
            href="#kontakt"
            wariant="obrys"
            tabIndex={widoczny ? 0 : -1}
            maly
            className="pasek-kontakt w-full bg-white"
          >
            Poproś o kontakt
          </PrzyciskOdslon>
        )}
        {/* Telefon po prawej, pod kciukiem. */}
        <PrzyciskOdslon
          href={firma.telefonHref}
          tabIndex={widoczny ? 0 : -1}
          maly
          className="w-full"
        >
          Zadzwoń
        </PrzyciskOdslon>
      </div>
    </div>
  );
}
