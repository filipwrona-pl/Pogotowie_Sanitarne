import { useEffect, type RefObject } from "react";

export type OpcjeWejscia = {
  start?: number; // element z górną krawędzią wyżej niż ta część okna zostaje bez animacji
  dol?: number; // ile procent okna od dołu ma minąć element, zanim ruszy
  prog?: number; // jaka część elementu musi być widoczna
};

// Jedno wejście, gdy element pojawia się na ekranie: data-wejscie „czeka”, potem „graj”.
// Bez skryptu i przy ograniczonym ruchu atrybutu nie ma, więc widać stan końcowy.
export function useWejscie(ref: RefObject<HTMLElement | null>, { start = 1, dol = 25, prog = 0 }: OpcjeWejscia = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * start) return;
    el.dataset.wejscie = "czeka";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        // Przy szybkim przewinięciu element może od razu znaleźć się nad ekranem.
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        el.dataset.wejscie = "graj";
        obserwator.disconnect();
      },
      { rootMargin: `0px 0px -${dol}% 0px`, threshold: prog },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.wejscie;
    };
  }, [ref, start, dol, prog]);
}
