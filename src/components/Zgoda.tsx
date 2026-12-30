"use client";

import { useEffect, useRef, useState } from "react";
import { DNI_ZGODY, narzedziaStatystyk, pomiar } from "@/lib/pomiar";
import {
  OTWORZ_ZGODE,
  odczytajWybor,
  wlaczStatystyki,
  wylaczStatystyki,
  zapiszWybor,
  zdarzenie,
  type Wybor,
} from "@/lib/zgoda";

// Baner zgody na statystyki. Oba przyciski wyglądają tak samo, strona działa też bez wyboru.
// Pokazuje się po wczytaniu, a z przycisku „Ustawienia statystyk” w każdej chwili.
// Na telefonie i tablecie chowa się, gdy widać formularz, chyba że otworzył go przycisk (data-reczna).
export function Zgoda() {
  const [otwarty, setOtwarty] = useState(false);
  const [reczna, setReczna] = useState(false);
  const [obecny, setObecny] = useState<Wybor | null>(null);
  const baner = useRef<HTMLElement>(null);
  const powrot = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const wybor = odczytajWybor();
    let czekaj = 0;
    if (wybor === "tak") wlaczStatystyki();
    else {
      wylaczStatystyki();
      if (!wybor) {
        // Na telefonie baner czeka na dolny pasek, żeby nie zasłonić numeru.
        const telefon = window.matchMedia("(max-width: 1023px) and (min-height: 501px)");
        const pokaz = () => {
          if (telefon.matches && !document.documentElement.hasAttribute("data-pasek")) {
            czekaj = window.setTimeout(pokaz, 400);
          } else setOtwarty(true);
        };
        czekaj = window.setTimeout(pokaz, 1200);
      }
    }

    const otworz = () => {
      powrot.current = document.activeElement as HTMLElement | null;
      setObecny(odczytajWybor());
      setReczna(true);
      setOtwarty(true);
      requestAnimationFrame(() => baner.current?.focus());
    };
    const klik = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.("a")?.getAttribute("href");
      if (href?.startsWith("tel:+48")) zdarzenie("klik_telefon");
      if (href?.startsWith("mailto:")) zdarzenie("klik_email");
    };
    window.addEventListener(OTWORZ_ZGODE, otworz);
    document.addEventListener("click", klik);
    return () => {
      clearTimeout(czekaj);
      window.removeEventListener(OTWORZ_ZGODE, otworz);
      document.removeEventListener("click", klik);
    };
  }, []);

  const wybierz = (wybor: Wybor) => {
    zapiszWybor(wybor);
    setOtwarty(false);
    powrot.current?.focus({ preventScroll: true });
    powrot.current = null;
    if (wybor === "tak") wlaczStatystyki();
    else wylaczStatystyki();
  };

  if (!otwarty) return null;

  return (
    <section ref={baner} tabIndex={-1} aria-labelledby="zgoda-tytul" className="zgoda" data-reczna={reczna || undefined} data-bez-pojaw>
      <h2 id="zgoda-tytul" className="text-lg leading-tight sm:text-[22px]">
        Zgoda na statystyki
      </h2>
      <p className="mt-2 text-sm leading-normal text-tekst-2">
        {obecny
          ? obecny === "tak"
            ? "Teraz statystyki są włączone. "
            : "Teraz statystyki są wyłączone. "
          : ""}
        Pogotowie Sanitarne chce policzyć odwiedziny przez {narzedziaStatystyk}, żeby poprawiać stronę.
        {pomiar.google
          ? ` Google zapisze pliki cookies na najwyżej ${DNI_ZGODY} dni i dostanie dane o wizycie, także w USA.`
          : ""}{" "}
        Zgodę wycofasz w stopce, a cookies zablokujesz też w przeglądarce.{" "}
        <a href="/polityka-prywatnosci#cookies" className="whitespace-nowrap text-czern underline underline-offset-2">
          Polityka prywatności
        </a>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4">
        <button type="button" className="zgoda-przycisk" onClick={() => wybierz("nie")}>
          Odrzucam
        </button>
        <button type="button" className="zgoda-przycisk" onClick={() => wybierz("tak")}>
          Akceptuję
        </button>
      </div>
    </section>
  );
}

export function UstawieniaStatystyk({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OTWORZ_ZGODE))}>
      Ustawienia statystyk
    </button>
  );
}
