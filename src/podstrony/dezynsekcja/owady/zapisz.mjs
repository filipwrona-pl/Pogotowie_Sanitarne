// node zapisz.mjs: zapisuje rysunki owadów do plików SVG obok (duży, mały na ciemny pas i sylwetka).
import { writeFileSync } from "node:fs";
import { rysunki } from "./rysunki.mjs";

const TUSZ = "#00331a";
const styl = {
  ksztalt: `fill="#fff" stroke="${TUSZ}" stroke-width="1.5"`,
  linia: `stroke="${TUSZ}"`,
  kreska: `stroke="${TUSZ}" stroke-width=".6" opacity=".8"`,
  tusz: `fill="${TUSZ}"`,
  ton: `fill="#006229"`,
};
const plik = (nazwa, tresc) =>
  writeFileSync(
    new URL(`./${nazwa}.svg`, import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="430" viewBox="-200 0 400 430" fill="none" stroke-linejoin="round" stroke-linecap="round">${tresc}</svg>\n`,
  );
// Ciało ma obrys z samych krzywych, nogi i czułki także z łuków i odcinków.
const cialo = (d) => !/[QL]/.test(d);

for (const [nazwa, warstwy] of Object.entries(rysunki)) {
  plik(nazwa, warstwy.map((w) => `<path d="${w.d}" ${styl[w.r]}${w.ton ? ` opacity="${w.ton}"` : ""}/>`).join(""));
  const ksztalty = warstwy.filter((w) => w.r === "ksztalt");
  plik(
    `${nazwa}-maly`,
    warstwy
      .filter((w) => w.r === "ksztalt" || w.r === "tusz")
      .map((w) => {
        if (w.r === "tusz") return `<path d="${w.d}" fill="#004d20"/>`;
        return `<path d="${w.d}" fill="#fff" stroke="${cialo(w.d) ? "#004d20" : "#fff"}" stroke-width="5"/>`;
      })
      .join(""),
  );
  plik(`${nazwa}-sylwetka`, `<g fill="#0d100e" stroke="#0d100e" stroke-width="5">${ksztalty.map((w) => `<path d="${w.d}"/>`).join("")}</g>`);
}
