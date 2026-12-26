import { Przedmiot, Stosy, goraStosu, type Stos } from "./Rzeczy";
import s from "./style.module.css";

// Stosy rosną ku prawej krawędzi ekranu, od podłogi po sufit.
const TYL: Stos[] = [
  { x: 330, y: 700, rzeczy: [["komoda", 170, 230], ["walizka", 150, 78, 8], ["pudlo", 130, 92, 14], ["gazety", 120, 52, 20], ["otwarte", 116, 96, 20]] },
  { x: 520, y: 700, rzeczy: [["pudlo", 160, 130], ["gazety", 150, 70, 4], ["telewizor", 160, 118, 0], ["ksiazki", 130, 78, 12], ["pudlo", 140, 104, 6], ["krzeslo", 116, 170, 14, 180]] },
  { x: 700, y: 700, rzeczy: [["komoda", 180, 290], ["pudlo", 150, 110, 8], ["walizka", 160, 84, 4], ["gazety", 140, 64, 10], ["pudlo", 140, 90, 6], ["worek", 140, 130, 4]] },
];
const PRZOD: Stos[] = [
  { x: 196, y: 800, rzeczy: [["pudlo", 150, 112], ["gazety", 136, 64, 8], ["ksiazki", 116, 78, 16]] },
  { x: 372, y: 800, rzeczy: [["walizka", 168, 96], ["pudlo", 146, 108, 10], ["gazety", 124, 56, 18]] },
  { x: 562, y: 800, rzeczy: [["pudlo", 158, 124], ["ksiazki", 140, 92, 8], ["walizka", 146, 80, 2], ["gazety", 124, 56, 12], ["otwarte", 110, 90, 18]] },
  { x: 742, y: 800, rzeczy: [["worek", 180, 180], ["pudlo", 150, 112, 10], ["gazety", 140, 74, 12], ["pudlo", 134, 90, 14], ["ksiazki", 120, 82, 16]] },
];

export function StosyHero({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 880 800" preserveAspectRatio="xMaxYMax meet" className={`${s.rysunek} ${className}`} aria-hidden="true">
      <Przedmiot r={["lampa", 104, 470]} x={236} y={700} />
      <Stosy stosy={TYL} />
      <Przedmiot r={["dywan", 58, 500]} x={492} y={760} />
      <Przedmiot r={["krzeslo", 106, 176]} x={92} y={798} />
      <Stosy stosy={PRZOD} />
      <Przedmiot r={["rower", 330, 210]} x={300} y={800} />
      <g className={s.zostaje}>
        <Przedmiot r={["ramka", 62, 78]} x={228} y={goraStosu(PRZOD[0])} />
        <Przedmiot r={["zegar", 58, 63]} x={400} y={goraStosu(PRZOD[1])} />
        <Przedmiot r={["szkatulka", 62, 40]} x={114} y={708} />
      </g>
    </svg>
  );
}
