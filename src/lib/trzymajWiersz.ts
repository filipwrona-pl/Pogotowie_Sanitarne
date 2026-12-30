// Strona się nie przewija przy klikaniu w rozwijane wiersze, chyba że zwijana wyżej treść
// wciągnęłaby kliknięty wiersz pod nagłówek strony: wtedy wiersz zatrzymuje się tuż pod nim.
const POD_NAGLOWKIEM = 104;

let przerwij = () => {};

export const pusc = () => przerwij();

export function trzymajWiersz(przycisk: Element) {
  przerwij();
  const granica = Math.min(przycisk.getBoundingClientRect().top, POD_NAGLOWKIEM);
  const koniec = performance.now() + 650;
  const nasluch = new AbortController();
  const trzymaj = () => {
    if (nasluch.signal.aborted) return;
    const roznica = przycisk.getBoundingClientRect().top - granica;
    if (roznica <= -1) window.scrollBy({ top: roznica, behavior: "instant" });
    if (performance.now() < koniec) requestAnimationFrame(trzymaj);
    else nasluch.abort();
  };
  przerwij = () => nasluch.abort();
  for (const z of ["wheel", "touchmove", "keydown"])
    window.addEventListener(z, przerwij, { passive: true, signal: nasluch.signal });
  requestAnimationFrame(trzymaj);
}
