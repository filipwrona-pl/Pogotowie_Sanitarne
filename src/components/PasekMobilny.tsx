"use client";

import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { useEffect, useState } from "react";
import { firma } from "@/lib/dane";

export function PasekMobilny() {
  const [widoczny, setWidoczny] = useState(false);

  useEffect(() => {
    let wKontakcie = false;
    const kontakt = document.getElementById("kontakt");
    const obserwator = new IntersectionObserver(([w]) => {
      wKontakcie = w.isIntersecting;
      ustaw();
    });
    if (kontakt) obserwator.observe(kontakt);
    function ustaw() {
      setWidoczny(window.scrollY > window.innerHeight * 0.8 && !wKontakcie);
    }
    window.addEventListener("scroll", ustaw, { passive: true });
    ustaw();
    return () => {
      window.removeEventListener("scroll", ustaw);
      obserwator.disconnect();
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-linia bg-tlo/95 px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-sm transition-transform duration-300 ease-[var(--ease-miekki)] lg:hidden ${
        widoczny ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!widoczny}
    >
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <PrzyciskOdslon
          href={firma.telefonHref}
          tabIndex={widoczny ? 0 : -1}
          maly
          className="w-full"
        >
          Zadzwoń
        </PrzyciskOdslon>
        <PrzyciskOdslon
          href="#kontakt"
          wariant="obrys"
          tabIndex={widoczny ? 0 : -1}
          maly
          className="w-full bg-white"
        >
          Poproś o kontakt
        </PrzyciskOdslon>
      </div>
    </div>
  );
}
