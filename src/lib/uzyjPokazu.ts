import { useCallback, useEffect, useRef, type RefObject } from "react";

const START = 400;
const POSTOJ = 700;

// Pokaz po kolei wszystkich etapów, raz, gdy element [data-scena] wejdzie na ekran.
// „graj” puszcza go od początku, „stop” kończy, gdy czytelnik sam wybierze etap.
// „ustaw” musi być stałą funkcją spoza komponentu.
export function usePokaz<T extends HTMLElement>(
  ref: RefObject<T | null>,
  ile: number,
  ustaw: (el: T, etap: number) => void,
  start = START,
  postoj = POSTOJ,
) {
  const czas = useRef(0);
  const widok = useRef<IntersectionObserver>(null);

  const stop = useCallback(() => {
    widok.current?.disconnect();
    clearTimeout(czas.current);
  }, []);
  const graj = useCallback(() => {
    stop();
    const pokaz = (etap: number) => {
      if (!ref.current) return;
      ustaw(ref.current, etap);
      if (etap < ile - 1) czas.current = window.setTimeout(pokaz, etap ? postoj : start, etap + 1);
    };
    pokaz(0);
  }, [ref, ile, ustaw, stop, start, postoj]);

  useEffect(() => {
    const scena = ref.current?.querySelector("[data-scena]");
    if (!scena || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    widok.current = new IntersectionObserver(([w]) => w.isIntersecting && graj(), { threshold: 0.6 });
    widok.current.observe(scena);
    return stop;
  }, [ref, graj, stop]);

  return { graj, stop };
}
