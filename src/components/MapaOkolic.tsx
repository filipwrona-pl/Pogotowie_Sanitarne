import Image, { type StaticImageData } from "next/image";
import type { PodstronaMiasta } from "@/lib/podstronyMiast";
import gliwice from "@/zdjecia/okolice-gliwice.webp";
import katowice from "@/zdjecia/okolice-katowice.webp";
import wroclaw from "@/zdjecia/okolice-wroclaw.webp";
import zakopane from "@/zdjecia/okolice-zakopane.webp";

// Zbliżenie mapy z „Gdzie działamy” na jedno miasto i miejscowości wokół.
// Położenie liczone jest od środka mapy: --d to szerokość jednego stopnia długości (.okolice-mapa w globals.css).
// Wycinki terenu robi materialy/mapa-zrodlo/renderuj-miasta.py: mają ten sam środek.
const PROPORCJA = 1.6167; // stopień szerokości względem stopnia długości

export function MapaOkolic({ m }: { m: PodstronaMiasta }) {
  const [szer, dl] = m.mapa.srodek;
  const miejsce = (p: { szer: number; dl: number }) => ({
    left: `calc(50% + var(--d) * ${(p.dl - dl).toFixed(4)})`,
    top: `calc(50% + var(--d) * ${((szer - p.szer) * PROPORCJA).toFixed(4)})`,
  });
  const miasto = SRODKI[m.slug];
  return (
    <div
      role="img"
      aria-label={`Mapa: ${m.nazwa} na tle okolicznych miast: ${m.mapa.punkty.map((p) => p.nazwa).join(", ")}`}
      className="okolice-mapa"
    >
      <div className="okolice-teren">
        <Image src={miasto.teren} alt="" preload sizes="(min-width: 1024px) 72vw, 145vw" className="okolice-obraz" />
      </div>
      {m.mapa.punkty.map((p) => (
        <span key={p.nazwa} aria-hidden="true" className={`okolice-punkt ${p.szerokie ? "max-xl:hidden" : p.odTabletu ? "max-sm:hidden" : ""}`} style={miejsce(p)}>
          <span className={`okolice-nazwa ${p.lewo ? "right-3" : "left-3"}`}>{p.nazwa}</span>
        </span>
      ))}
      <span aria-hidden="true" className="okolice-punkt okolice-miasto" style={miejsce(miasto)}>
        <span className={`okolice-nazwa ${miasto.lewo ? "right-5" : "left-5"}`}>{m.nazwa}</span>
      </span>
    </div>
  );
}

const SRODKI: Record<string, { szer: number; dl: number; lewo?: true; teren: StaticImageData }> = {
  gliwice: { szer: 50.294, dl: 18.668, lewo: true, teren: gliwice },
  katowice: { szer: 50.264, dl: 19.024, teren: katowice },
  wroclaw: { szer: 51.108, dl: 17.038, teren: wroclaw },
  zakopane: { szer: 49.299, dl: 19.949, teren: zakopane },
};
