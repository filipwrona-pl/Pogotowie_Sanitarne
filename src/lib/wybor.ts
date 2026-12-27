// Wybór jednej z kilku rzeczy bez Reacta w przeglądarce. Układ powstaje na serwerze, potem zmieniają się tylko atrybuty:
//   data-wybor="x"    przycisk, który wybiera x (aria-pressed, aria-expanded albo aria-selected)
//   data-dla="x y"    element należący do x i y, przy wyborze dostaje data-jest, a poprzedni data-bylo
//   data-odznacz      ponowne kliknięcie cofa wybór
//   data-wylacz       bez wyboru element jest wyłączony z klawiatury i czytników ekranu (inert)
//   data-zostaje      element raz wybrany zostaje wybrany
//   data-opis         tekst dla elementu [data-opisany]
//   data-graj         animacja wejścia rusza od nowa przy każdym wyborze
// Kilka niezależnych wyborów w jednym miejscu rozróżnia przedrostek: "miasto:gliwice usluga:zgon".

const grupa = (x: string) => (x.includes(":") ? x.slice(0, x.indexOf(":") + 1) : "");
const zawiera = (stan: string, dla: string) => dla.split(" ").some((x) => stan.split(" ").includes(x));

// Atrybuty przy pierwszym wyświetleniu.
export const naStart = (stan: string) => ({
  opcja: (x: string, atrybut: "aria-pressed" | "aria-expanded" | "aria-selected" = "aria-pressed") => ({
    "data-wybor": x,
    [atrybut]: zawiera(stan, x.split(" ")[0]),
  }),
  dla: (x: string) => ({ "data-dla": x, "data-jest": zawiera(stan, x) ? "" : undefined }),
});

export function ustawWybor(el: HTMLElement, nowe: string) {
  const zmieniane = nowe.split(" ").map(grupa);
  const reszta = (el.dataset.stan ?? "").split(" ").filter((x) => !zmieniane.includes(grupa(x)));
  const stan = [...reszta, nowe].join(" ");
  el.dataset.stan = stan;

  for (const e of el.querySelectorAll<HTMLElement>("[data-wybor]")) {
    const jest = zawiera(stan, e.dataset.wybor!.split(" ")[0]);
    for (const a of ["aria-pressed", "aria-expanded", "aria-selected"])
      if (e.hasAttribute(a)) e.setAttribute(a, String(jest));
    if (e.getAttribute("role") === "tab") e.tabIndex = jest ? 0 : -1;
  }
  for (const e of el.querySelectorAll<HTMLElement>("[data-dla]")) {
    const bylo = e.hasAttribute("data-jest");
    const jest = zawiera(stan, e.dataset.dla!) || (bylo && e.hasAttribute("data-zostaje"));
    e.toggleAttribute("data-bylo", bylo && !jest);
    e.toggleAttribute("data-jest", jest);
    if (e.hasAttribute("data-wylacz")) e.inert = !jest;
    if (e instanceof HTMLDetailsElement) e.open = jest;
  }
}

export function kliknijWybor(el: HTMLElement, opcja: HTMLElement) {
  const x = opcja.dataset.wybor!;
  const cofnij = opcja.hasAttribute("data-odznacz") && zawiera(el.dataset.stan ?? "", x);
  ustawWybor(el, cofnij ? grupa(x) : x);
  const opisany = el.querySelector("[data-opisany]");
  const { opis } = opcja.dataset;
  if (opis !== undefined && opisany?.getAttribute("role") === "img") opisany.setAttribute("aria-label", opis);
  else if (opis !== undefined && opisany) opisany.textContent = opis;
  el.querySelectorAll<HTMLElement>("[data-wejscie='czeka'], [data-graj]").forEach((e) => (e.dataset.wejscie = "graj"));
}
