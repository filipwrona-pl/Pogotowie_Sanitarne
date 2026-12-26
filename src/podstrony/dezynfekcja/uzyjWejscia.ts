"use client";

import { useEffect, type RefObject } from "react";

// Jedno wejście, gdy element pojawia się na ekranie: data-wejscie „czeka”, potem „graj”.
// Bez skryptu i przy ograniczonym ruchu atrybutu nie ma, więc widać stan końcowy.
export function useWejscie(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.wejscie = "czeka";
    const obserwator = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting && w.boundingClientRect.top > 0) return;
        el.dataset.wejscie = "graj";
        obserwator.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    obserwator.observe(el);
    return () => {
      obserwator.disconnect();
      delete el.dataset.wejscie;
    };
  }, [ref]);
}
